import type { Locale } from "@/i18n/config";

/**
 * The shop's legal and contact details — shown on the contact page, in the footer and in the
 * policies. Change them here only.
 */
export const BUSINESS = {
  legalName: {
    hy: "ԱՁ Արմէն Կուրղիկյան",
    en: "Individual Entrepreneur Armen Kurghikyan",
    ru: "ИП Армен Кургикян",
  } satisfies Record<Locale, string>,
  tin: "37490173",
  address: {
    hy: "ՀՀ, ք. Երևան, Վահրամ Փափազյան փող. 12/36",
    en: "12/36 Vahram Papazyan St, Yerevan, Armenia",
    ru: "Армения, г. Ереван, ул. Ваграма Папазяна 12/36",
  } satisfies Record<Locale, string>,
  phone: "+374 44 305537",
  phoneHref: "tel:+37444305537",
  email: "doggysshopam@gmail.com",
  /** Fill in when the accounts exist; empty links are not shown. */
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

/** Delivery windows (same every day). Used in the delivery terms and in the cart. */
export const DELIVERY_WINDOWS = {
  firstCutoff: "15:00",
  first: "15:00–19:00",
  secondCutoff: "19:00",
  second: "19:00–22:00",
};

/** Which delivery window an order placed now (Yerevan time) goes into. */
export function nextDeliveryWindow(now = new Date()): { today: boolean; cutoff?: string; window: string } {
  const hm = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Yerevan", hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
  if (hm < DELIVERY_WINDOWS.firstCutoff) return { today: true, cutoff: DELIVERY_WINDOWS.firstCutoff, window: DELIVERY_WINDOWS.first };
  if (hm < DELIVERY_WINDOWS.secondCutoff) return { today: true, cutoff: DELIVERY_WINDOWS.secondCutoff, window: DELIVERY_WINDOWS.second };
  return { today: false, window: DELIVERY_WINDOWS.first };
}
