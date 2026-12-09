import { isValidChecksum, idramAccountId, sameAmount } from "@/lib/payments/idram";
import { markOrderPaid } from "@/lib/orders";
import { prisma } from "@/lib/prisma";

/**
 * Idram's RESULT_URL. Idram calls it twice per payment (form-encoded POST):
 *  1. Precheck (EDP_PRECHECK=YES): is this a real order for this amount? Answer "OK" to let the
 *     customer pay.
 *  2. Confirmation: the payment went through. Checked with EDP_CHECKSUM, then the order is paid.
 * Any answer other than "OK" makes Idram refuse or retry.
 */
function reply(text: string) {
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}

export async function POST(req: Request) {
  const form = new URLSearchParams(await req.text());
  const billNo = form.get("EDP_BILL_NO") ?? "";
  const amount = form.get("EDP_AMOUNT");

  const order = billNo
    ? await prisma.order.findUnique({ where: { id: billNo }, include: { payment: true } })
    : null;
  const isOurAccount = form.get("EDP_REC_ACCOUNT") === idramAccountId();
  const matches =
    order !== null && order.payment?.method === "IDRAM" && isOurAccount && sameAmount(amount, order.totalAmd);

  if (form.get("EDP_PRECHECK") === "YES") {
    return reply(matches && order?.status === "PENDING_PAYMENT" ? "OK" : "NOT_FOUND");
  }

  if (!isValidChecksum(form)) {
    console.error("[idram] confirmation with a wrong checksum", { billNo });
    return reply("CHECKSUM_ERROR");
  }
  if (!matches || !order) {
    console.error("[idram] confirmation does not match an order", { billNo, amount });
    return reply("NOT_FOUND");
  }

  await markOrderPaid(order.id, form.get("EDP_TRANS_ID"));
  return reply("OK");
}
