/**
 * Idram wallet payments ("Idram Payment System merchant interface description").
 *
 * Settings (from Idram after signing the agreement, set in the hosting's environment variables):
 *   IDRAM_ACCOUNT_ID  the shop's IdramID (EDP_REC_ACCOUNT)
 *   IDRAM_SECRET_KEY  secret key, used to check that payment confirmations really come from Idram
 *
 * Idram's staff set these three addresses for the shop (see README):
 *   RESULT_URL   https://<site>/api/payments/idram/result
 *   SUCCESS_URL  https://<site>/api/payments/idram/success
 *   FAIL_URL     https://<site>/api/payments/idram/fail
 */
import { createHash, timingSafeEqual } from "node:crypto";
import type { Locale } from "@/i18n/config";

export const IDRAM_PAYMENT_URL = "https://banking.idram.am/Payment/GetPayment";

function config() {
  const accountId = process.env.IDRAM_ACCOUNT_ID?.trim();
  const secretKey = process.env.IDRAM_SECRET_KEY;
  return accountId && secretKey ? { accountId, secretKey } : null;
}

export function isIdramConfigured(): boolean {
  return config() !== null;
}

export function idramAccountId(): string | null {
  return config()?.accountId ?? null;
}

const IDRAM_LANGUAGE: Record<Locale, string> = { en: "EN", hy: "AM", ru: "RU" };

/** Fields of the form the customer's browser posts to Idram. */
export function idramPaymentForm(input: { billNo: string; amountAmd: number; description: string; locale: Locale }) {
  const settings = config();
  if (!settings) throw new Error("Idram is not configured (IDRAM_ACCOUNT_ID / IDRAM_SECRET_KEY).");
  return {
    action: IDRAM_PAYMENT_URL,
    fields: {
      EDP_LANGUAGE: IDRAM_LANGUAGE[input.locale],
      EDP_REC_ACCOUNT: settings.accountId,
      EDP_DESCRIPTION: input.description.slice(0, 250),
      EDP_AMOUNT: String(input.amountAmd),
      EDP_BILL_NO: input.billNo,
    },
  };
}

/** Idram sends amounts as "1900" or "1900.00"; compare them as numbers of dram. */
export function sameAmount(idramAmount: string | null, amountAmd: number): boolean {
  if (!idramAmount) return false;
  const value = Number(idramAmount);
  return Number.isFinite(value) && Math.abs(value - amountAmd) < 0.005;
}

/**
 * Checks EDP_CHECKSUM of a payment confirmation: MD5 of
 * EDP_REC_ACCOUNT:EDP_AMOUNT:SECRET_KEY:EDP_BILL_NO:EDP_PAYER_ACCOUNT:EDP_TRANS_ID:EDP_TRANS_DATE
 */
export function isValidChecksum(form: URLSearchParams): boolean {
  const settings = config();
  const received = form.get("EDP_CHECKSUM");
  if (!settings || !received) return false;

  const text = [
    form.get("EDP_REC_ACCOUNT") ?? "",
    form.get("EDP_AMOUNT") ?? "",
    settings.secretKey,
    form.get("EDP_BILL_NO") ?? "",
    form.get("EDP_PAYER_ACCOUNT") ?? "",
    form.get("EDP_TRANS_ID") ?? "",
    form.get("EDP_TRANS_DATE") ?? "",
  ].join(":");
  const expected = createHash("md5").update(text, "utf8").digest("hex");

  const a = Buffer.from(expected.toLowerCase());
  const b = Buffer.from(received.trim().toLowerCase());
  return a.length === b.length && timingSafeEqual(a, b);
}
