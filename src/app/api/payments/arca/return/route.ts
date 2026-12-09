import { NextResponse } from "next/server";
import { syncCardPayment } from "@/lib/orders";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site-url";

/**
 * The card payment page sends the customer back here (?orderId=<gateway order id>). We ask the
 * gateway itself how the payment ended — the address alone proves nothing — then show the order.
 */
export async function GET(req: Request) {
  const gatewayOrderId = new URL(req.url).searchParams.get("orderId");
  const payment = gatewayOrderId
    ? await prisma.payment.findUnique({ where: { providerOrderId: gatewayOrderId }, include: { order: true } })
    : null;
  if (!payment) {
    return NextResponse.redirect(`${siteUrl()}/cart`, 303);
  }

  try {
    await syncCardPayment(payment.orderId);
  } catch (error) {
    // The order page tries again when it opens, and the admin pages re-check waiting orders.
    console.error("[arca] status check on return failed", error);
  }

  const { id, accessToken } = payment.order;
  return NextResponse.redirect(`${siteUrl()}/orders/${id}?token=${accessToken}`, 303);
}
