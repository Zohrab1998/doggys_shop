import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { getCartOwner } from "@/lib/cart-owner";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { formatPrice } from "@/lib/catalog";
import { MIN_ORDER_AMD, quoteDelivery } from "@/lib/delivery";
import { isCardPaymentConfigured, registerCardPayment } from "@/lib/payments/arca";
import { idramPaymentForm, isIdramConfigured } from "@/lib/payments/idram";
import { markPaymentFailed } from "@/lib/orders";
import { siteUrl } from "@/lib/site-url";
import { prisma } from "@/lib/prisma";

const checkoutSchema = z.object({
  deliveryAddress: z.string().trim().min(1).max(500),
  phone: z.string().trim().min(1).max(50),
  // Only needed for guests; signed-in customers use their account details.
  name: z.string().trim().max(120).optional(),
  email: z.union([z.literal(""), z.email()]).optional(),
  paymentMethod: z.enum(["CARD", "IDRAM"]),
  agreed: z.literal(true),
});

export async function POST(req: Request) {
  try {
    const { locale, m } = await getI18n();
    const owner = await getCartOwner();
    if (!owner) {
      return NextResponse.json({ ok: false, message: m.cart.empty }, { status: 400 });
    }
    const parsed = checkoutSchema.safeParse(await req.json());
    if (!parsed.success) {
      const agreementMissing = parsed.error.issues.some((issue) => issue.path[0] === "agreed");
      return NextResponse.json(
        { ok: false, message: agreementMissing ? m.cart.needAgree : m.cart.needAddress },
        { status: 400 },
      );
    }

    const paymentMethod = parsed.data.paymentMethod;
    const methodAvailable = paymentMethod === "CARD" ? isCardPaymentConfigured() : isIdramConfigured();
    if (!methodAvailable) {
      return NextResponse.json({ ok: false, message: m.cart.noPayment }, { status: 400 });
    }

    const customerName = owner.kind === "user" ? owner.user.name : parsed.data.name;
    const customerEmail = owner.kind === "user" ? owner.user.email : parsed.data.email;
    if (owner.kind === "guest" && (!customerName || !customerEmail)) {
      return NextResponse.json({ ok: false, message: m.cart.needContact }, { status: 400 });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: owner.where,
      include: { product: true },
    });

    if (cartItems.length === 0) {
      return NextResponse.json({ ok: false, message: m.cart.empty }, { status: 400 });
    }

    const unavailable = cartItems.find((item) => !item.product.inStock);
    if (unavailable) {
      return NextResponse.json(
        { ok: false, message: fmt(m.cart.outOfStockError, { name: unavailable.product.name }) },
        { status: 400 },
      );
    }

    const subtotalAmd = cartItems.reduce((sum, item) => sum + item.product.priceAmd * item.quantity, 0);
    const delivery = quoteDelivery(subtotalAmd);
    if (!delivery.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message: fmt(m.cart.minOrderError, {
            min: formatPrice(MIN_ORDER_AMD),
            amount: formatPrice(delivery.remainingAmd),
          }),
        },
        { status: 400 },
      );
    }
    const totalAmd = delivery.totalAmd;

    const accessToken = randomUUID();
    const order = await prisma.order.create({
      data: {
        ...owner.where,
        customerName: customerName ?? null,
        customerEmail: customerEmail ?? null,
        accessToken,
        totalAmd,
        deliveryFeeAmd: delivery.feeAmd,
        deliveryAddress: parsed.data.deliveryAddress,
        phone: parsed.data.phone,
        items: {
          create: cartItems.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            priceAmd: item.product.priceAmd,
            quantity: item.quantity,
          })),
        },
      },
    });

    await prisma.payment.create({ data: { orderId: order.id, method: paymentMethod, amountAmd: totalAmd } });

    const description = `Doggy's Shop #${order.id.slice(0, 8)}`;
    // The order page link (with the guest's secret token) — the browser keeps it so it can find
    // the order again after the payment page.
    const orderLink = { id: order.id, token: accessToken };

    if (paymentMethod === "IDRAM") {
      const form = idramPaymentForm({ billNo: order.id, amountAmd: totalAmd, description, locale });
      return NextResponse.json({ ok: true, order: orderLink, idram: form });
    }

    try {
      const card = await registerCardPayment({
        orderNumber: order.id,
        amountAmd: totalAmd,
        returnUrl: `${siteUrl()}/api/payments/arca/return`,
        description,
        locale,
      });
      await prisma.payment.update({ where: { orderId: order.id }, data: { providerOrderId: card.gatewayOrderId } });
      return NextResponse.json({ ok: true, order: orderLink, redirectUrl: card.paymentPageUrl });
    } catch (error) {
      await markPaymentFailed(order.id);
      throw error;
    }
  } catch (error) {
    // Details go to the server log; customers get a plain message.
    console.error("[checkout] failed", error);
    return NextResponse.json({ ok: false, message: (await getI18n()).m.cart.checkoutFailed }, { status: 500 });
  }
}
