"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/i18n/client";

const LAST_ORDER_KEY = "doggys:last-order";

function readSavedOrder(): string {
  try {
    return localStorage.getItem(LAST_ORDER_KEY) ?? "";
  } catch {
    return "";
  }
}

const noSubscription = () => () => {};

/**
 * Where Idram sends the customer after paying. The browser remembered which order it was
 * paying for (saved at checkout), so it opens that order's page.
 */
export default function PaymentReturn() {
  const router = useRouter();
  const { m } = useI18n();
  const failed = useSearchParams().get("result") === "fail";
  // null while rendering on the server; "" in the browser when nothing was saved.
  const savedText = useSyncExternalStore(noSubscription, readSavedOrder, () => null);
  let saved: { id?: string; token?: string } | null = null;
  try {
    saved = savedText ? JSON.parse(savedText) : null;
  } catch {
    saved = null;
  }
  const target = saved?.id && saved.token ? `/orders/${saved.id}?token=${saved.token}` : null;
  const lost = savedText !== null && !target;

  useEffect(() => {
    if (!failed && target) router.replace(target);
  }, [failed, target, router]);

  if (failed) {
    return (
      <>
        <h1 className="text-2xl font-extrabold text-brand-navy">{m.payment.failedTitle}</h1>
        <p className="mt-3 text-brand-navy/70">{m.payment.failedText}</p>
        <Link href="/cart" className="mt-6 inline-block rounded-full bg-brand-orange px-6 py-3 font-bold text-white">
          {m.payment.backToCart}
        </Link>
      </>
    );
  }
  return (
    <>
      <h1 className="text-2xl font-extrabold text-brand-navy">{m.payment.thanksTitle}</h1>
      <p className="mt-3 text-brand-navy/70">{lost ? m.payment.thanksNoOrder : m.payment.opening}</p>
      {lost ? (
        <Link href="/orders" className="mt-6 inline-block rounded-full bg-brand-orange px-6 py-3 font-bold text-white">
          {m.payment.myOrders}
        </Link>
      ) : null}
    </>
  );
}
