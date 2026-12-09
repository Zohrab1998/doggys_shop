/**
 * Card payments through the ArCa e-commerce payment gateway (EPG), used by most Armenian banks.
 * See "EPG Merchant Integration Guide": register.do (4.1) and getOrderStatus.do (4.9).
 *
 * Settings (from the bank, set in the hosting's environment variables):
 *   ARCA_API_URL   e.g. https://<host>/payment/rest   (the bank gives a test and a live address)
 *   ARCA_USERNAME  API user login
 *   ARCA_PASSWORD  API user password
 */
import type { Locale } from "@/i18n/config";

const AMD_ISO_CODE = "051"; // ISO 4217 numeric code for Armenian dram

function config() {
  const url = process.env.ARCA_API_URL?.trim().replace(/\/$/, "");
  const userName = process.env.ARCA_USERNAME?.trim();
  const password = process.env.ARCA_PASSWORD;
  return url && userName && password ? { url, userName, password } : null;
}

export function isCardPaymentConfigured(): boolean {
  return config() !== null;
}

async function call<T>(method: string, params: Record<string, string>): Promise<T> {
  const settings = config();
  if (!settings) throw new Error("Card payments are not configured (ARCA_API_URL / ARCA_USERNAME / ARCA_PASSWORD).");

  // POST with a form body, as the guide recommends, so the password never ends up in URL logs.
  const res = await fetch(`${settings.url}/${method}`, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      accept: "application/json, text/javascript, */*;",
    },
    body: new URLSearchParams({ userName: settings.userName, password: settings.password, ...params }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`ArCa ${method} answered HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

/** The gateway works in the minor unit; for AMD that is 1/100 of a dram. */
export function toMinorUnits(amd: number): string {
  return String(Math.round(amd * 100));
}

export async function registerCardPayment(input: {
  orderNumber: string;
  amountAmd: number;
  returnUrl: string;
  description: string;
  locale: Locale;
}): Promise<{ gatewayOrderId: string; paymentPageUrl: string }> {
  const result = await call<{ orderId?: string; formUrl?: string; errorCode?: string | number; errorMessage?: string }>(
    "register.do",
    {
      orderNumber: input.orderNumber,
      amount: toMinorUnits(input.amountAmd),
      currency: AMD_ISO_CODE,
      returnUrl: input.returnUrl,
      description: input.description.slice(0, 600),
      language: input.locale, // en / hy / ru — ISO 639-1, as the gateway expects
    },
  );

  if (Number(result.errorCode ?? 0) !== 0 || !result.orderId || !result.formUrl) {
    throw new Error(`ArCa register.do failed: ${result.errorCode} ${result.errorMessage ?? ""}`.trim());
  }
  return { gatewayOrderId: result.orderId, paymentPageUrl: result.formUrl };
}

export type CardPaymentState = "paid" | "pending" | "failed";

/**
 * Asks the gateway how a payment ended. Status 1 = approved, 2 = amount deposited (both mean
 * the customer paid, since we use one-phase payments); 0 = not paid yet; 3, 4, 6 and -1 = reversed,
 * refunded or declined.
 */
export async function getCardPaymentState(
  gatewayOrderId: string,
  expectedAmountAmd: number,
): Promise<{ state: CardPaymentState; authorizationCode?: string }> {
  const result = await call<{
    OrderStatus?: number;
    Amount?: number;
    ErrorCode?: string | number;
    ErrorMessage?: string;
    authorizationResponseId?: string;
    approvalCode?: string;
  }>("getOrderStatus.do", { orderId: gatewayOrderId });

  if (result.OrderStatus === undefined) {
    throw new Error(`ArCa getOrderStatus.do: ${result.ErrorCode} ${result.ErrorMessage ?? ""}`.trim());
  }
  if (result.OrderStatus === 1 || result.OrderStatus === 2) {
    if (result.Amount !== undefined && String(result.Amount) !== toMinorUnits(expectedAmountAmd)) {
      // Paid, but not the amount of this order — never accept that as payment.
      console.error("[arca] amount mismatch", { gatewayOrderId, got: result.Amount, expectedAmountAmd });
      return { state: "failed" };
    }
    return { state: "paid", authorizationCode: result.authorizationResponseId ?? result.approvalCode };
  }
  if (result.OrderStatus === 0) return { state: "pending" };
  return { state: "failed" };
}
