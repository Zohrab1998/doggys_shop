import { getCardPaymentState } from "@/lib/payments/arca";
import { prisma } from "@/lib/prisma";

/**
 * Marks an order paid and empties the cart it came from. Safe to call more than once: only an
 * order that is still waiting for payment changes.
 */
export async function markOrderPaid(orderId: string, providerTransactionId?: string | null) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.status !== "PENDING_PAYMENT") return;

  await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { orderId },
      data: { status: "SUCCEEDED", providerTransactionId: providerTransactionId ?? undefined },
    });
    await tx.order.update({
      where: { id: orderId },
      data: { status: "PAID", paidAt: new Date() },
    });
    if (order.userId) {
      await tx.cartItem.deleteMany({ where: { userId: order.userId } });
    } else if (order.guestId) {
      await tx.cartItem.deleteMany({ where: { guestId: order.guestId } });
    }
  });
}

export async function markPaymentFailed(orderId: string) {
  await prisma.payment.updateMany({
    where: { orderId, status: "REQUIRES_ACTION" },
    data: { status: "FAILED" },
  });
}

/**
 * Asks the card gateway how a card payment ended and records the answer. Used when the customer
 * comes back from the payment page, when an order page is opened, and from the admin pages
 * (in case a customer closed the browser before coming back).
 */
export async function syncCardPayment(orderId: string): Promise<"paid" | "pending" | "failed" | "skipped"> {
  const payment = await prisma.payment.findUnique({ where: { orderId }, include: { order: true } });
  if (!payment || payment.method !== "CARD" || !payment.providerOrderId) return "skipped";
  if (payment.order.status !== "PENDING_PAYMENT") return "skipped";

  const result = await getCardPaymentState(payment.providerOrderId, payment.amountAmd);
  if (result.state === "paid") {
    await markOrderPaid(orderId, result.authorizationCode);
  } else if (result.state === "failed") {
    await markPaymentFailed(orderId);
  }
  return result.state;
}

/** Re-checks recent card orders still waiting for payment (at most `limit`). Never throws. */
export async function syncRecentCardPayments(limit = 20) {
  const since = new Date(Date.now() - 3 * 24 * 3_600_000);
  const pending = await prisma.payment.findMany({
    where: { method: "CARD", status: "REQUIRES_ACTION", providerOrderId: { not: null }, createdAt: { gte: since } },
    orderBy: { createdAt: "desc" },
    take: limit,
    select: { orderId: true },
  });
  for (const { orderId } of pending) {
    try {
      await syncCardPayment(orderId);
    } catch (error) {
      console.error("[payments] card status check failed", orderId, error);
    }
  }
}

/** Orders that count as sales (money received). */
export const PAID_STATUSES = ["PAID", "SHIPPED", "DELIVERED"] as const;

export const ORDER_STATUS_LABEL: Record<string, string> = {
  PENDING_PAYMENT: "Awaiting payment",
  PAID: "Paid",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};
