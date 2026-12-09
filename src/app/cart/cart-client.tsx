"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductImage from "@/components/product-image";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/config";
import { formatPrice } from "@/lib/catalog";
import { nextDeliveryWindow } from "@/lib/business";
import { MIN_ORDER_AMD, quoteDelivery } from "@/lib/delivery";

type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string;
    priceAmd: number;
    animalType: "DOG" | "CAT" | "BIRD" | "HAMSTER";
  };
};

type PaymentMethod = "CARD" | "IDRAM";

const LAST_ORDER_KEY = "doggys:last-order";

/** Sends the browser to Idram with the fields the shop's server prepared. */
function postToIdram(idram: { action: string; fields: Record<string, string> }) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = idram.action;
  for (const [name, value] of Object.entries(idram.fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
}

export default function CartClient({
  isGuest,
  paymentMethods,
}: {
  isGuest: boolean;
  /** Payment methods switched on in the hosting settings. */
  paymentMethods: PaymentMethod[];
}) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(paymentMethods[0] ?? null);
  const [agreed, setAgreed] = useState(false);
  const { m } = useI18n();
  const [items, setItems] = useState<CartItem[] | null>(null);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);

  async function load() {
    const res = await fetch("/api/cart");
    const data = (await res.json()) as { ok: boolean; items?: CartItem[] };
    if (data.ok) setItems(data.items ?? []);
  }

  useEffect(() => {
    // Standard fetch-on-mount; the rule can't see the setState only happens after the fetch resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, []);

  async function updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) return;
    await fetch(`/api/cart/${productId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ quantity }),
    });
    window.dispatchEvent(new Event("cart:changed"));
    void load();
  }

  async function removeItem(productId: string) {
    await fetch(`/api/cart/${productId}`, { method: "DELETE" });
    window.dispatchEvent(new Event("cart:changed"));
    void load();
  }

  async function onCheckout() {
    if (!address.trim() || !phone.trim()) {
      setMessage(m.cart.needAddress);
      return;
    }
    if (isGuest && (!name.trim() || !email.trim())) {
      setMessage(m.cart.needContact);
      return;
    }
    if (!paymentMethod) {
      setMessage(m.cart.noPayment);
      return;
    }
    if (!agreed) {
      setMessage(m.cart.needAgree);
      return;
    }
    setCheckingOut(true);
    setMessage(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ deliveryAddress: address, phone, name, email, paymentMethod, agreed }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        order?: { id: string; token: string };
        redirectUrl?: string;
        idram?: { action: string; fields: Record<string, string> };
      };
      if (!res.ok || !data.ok || (!data.redirectUrl && !data.idram)) {
        throw new Error(data.message ?? m.cart.checkoutFailed);
      }
      // Remember the order, so the page Idram returns to can open it (guests have no account).
      try {
        localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(data.order));
      } catch {
        // Private browsing: the customer can still find the order through the confirmation email.
      }
      if (data.idram) {
        postToIdram(data.idram);
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : m.cart.checkoutFailed);
      setCheckingOut(false);
    }
  }

  if (items === null) {
    return <p className="mt-8 text-brand-navy/60">{m.cart.loading}</p>;
  }

  if (items.length === 0) {
    return (
      <div className="mt-8">
        <p className="text-brand-navy/60">{m.cart.empty}</p>
        <Link href="/shop" className="mt-4 inline-block font-bold text-brand-orange hover:underline">
          {m.cart.browse}
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.priceAmd * item.quantity, 0);
  const delivery = quoteDelivery(subtotal);
  const deliverySlot = nextDeliveryWindow();
  const progress = Math.min(100, Math.round((subtotal / MIN_ORDER_AMD) * 100));

  return (
    <div className="mt-8 space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
            <ProductImage imageUrl={item.product.imageUrl} name={item.product.name} animalType={item.product.animalType} />
          </div>
          <div className="min-w-0 flex-1">
            <Link href={`/shop/${item.product.slug}`} className="font-bold text-brand-navy hover:underline">
              {item.product.name}
            </Link>
            <p className="text-sm text-brand-navy/60">{formatPrice(item.product.priceAmd)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="h-8 w-8 rounded-full border border-brand-navy/20 text-brand-navy"
            >
              −
            </button>
            <span className="w-6 text-center">{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="h-8 w-8 rounded-full border border-brand-navy/20 text-brand-navy"
            >
              +
            </button>
          </div>
          <p className="w-28 text-right font-bold text-brand-navy">
            {formatPrice(item.product.priceAmd * item.quantity)}
          </p>
          <button
            type="button"
            onClick={() => removeItem(item.product.id)}
            className="text-sm font-medium text-red-600 hover:underline"
          >
            {m.cart.remove}
          </button>
        </div>
      ))}

      <div className="rounded-2xl bg-white p-5 shadow-sm">
        {/* Progress towards the free-delivery minimum */}
        <div className="rounded-xl bg-brand-sky p-4">
          <p className="text-sm font-bold text-brand-navy">
            {delivery.remainingAmd > 0
              ? delivery.allowed
                ? fmt(m.cart.addMoreFree, { amount: formatPrice(delivery.remainingAmd) })
                : fmt(m.cart.addMoreMin, {
                    amount: formatPrice(delivery.remainingAmd),
                    min: formatPrice(MIN_ORDER_AMD),
                  })
              : m.cart.freeYes}
          </p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-brand-orange transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-brand-navy/70">
            {deliverySlot.today
              ? fmt(m.cart.deliveryWindow, { cutoff: deliverySlot.cutoff ?? "", window: deliverySlot.window })
              : fmt(m.cart.deliveryTomorrow, { window: deliverySlot.window })}
          </p>
        </div>

        <dl className="mt-5 space-y-1.5 text-brand-navy">
          <div className="flex items-center justify-between">
            <dt>{m.cart.subtotal}</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt>{m.cart.delivery}</dt>
            <dd>{delivery.feeAmd > 0 ? formatPrice(delivery.feeAmd) : delivery.allowed ? m.cart.free : "—"}</dd>
          </div>
          <div className="flex items-center justify-between border-t border-brand-sky pt-2 text-lg font-extrabold">
            <dt>{m.cart.total}</dt>
            <dd>{formatPrice(delivery.totalAmd)}</dd>
          </div>
        </dl>

        <div className="mt-5 space-y-3">
          {isGuest ? (
            <>
              <p className="rounded-xl bg-brand-sky p-3 text-sm text-brand-navy">
                {m.cart.guestBefore}
                <Link href="/signin?callbackUrl=/cart" className="font-bold text-brand-orange hover:underline">
                  {m.cart.guestLink}
                </Link>
                {m.cart.guestAfter}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="guest-name" className="text-xs font-semibold tracking-wider text-brand-navy/60 uppercase">
                    {m.cart.name}
                  </label>
                  <input
                    id="guest-name"
                    autoComplete="name"
                    className="mt-1 w-full rounded-xl border border-sky-500/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="guest-email" className="text-xs font-semibold tracking-wider text-brand-navy/60 uppercase">
                    {m.cart.email}
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    autoComplete="email"
                    className="mt-1 w-full rounded-xl border border-sky-500/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </>
          ) : null}
          <div>
            <label className="text-xs font-semibold tracking-wider text-brand-navy/60 uppercase">
              {m.cart.address}
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-sky-500/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-sky-500"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={m.cart.addressPlaceholder}
            />
          </div>
          <div>
            <label className="text-xs font-semibold tracking-wider text-brand-navy/60 uppercase">{m.cart.phone}</label>
            <input
              className="mt-1 w-full rounded-xl border border-sky-500/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-sky-500"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+374 ..."
            />
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className="text-xs font-semibold tracking-wider text-brand-navy/60 uppercase">{m.cart.payWith}</legend>
          {paymentMethods.length === 0 ? (
            <p className="mt-2 rounded-xl bg-brand-sky p-3 text-sm text-brand-navy">{m.cart.noPayment}</p>
          ) : (
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {paymentMethods.map((method) => {
                const selected = method === paymentMethod;
                return (
                  <label
                    key={method}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 bg-white p-3 transition ${
                      selected ? "border-brand-blue" : "border-transparent ring-1 ring-brand-blue/15"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      className="mt-1"
                      checked={selected}
                      onChange={() => setPaymentMethod(method)}
                    />
                    <span>
                      <span className="block font-bold text-brand-navy">
                        {method === "CARD" ? m.cart.methodCard : m.cart.methodIdram}
                      </span>
                      <span className="block text-xs text-brand-navy/60">
                        {method === "CARD" ? m.cart.methodCardHint : m.cart.methodIdramHint}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-brand-navy">
          <input type="checkbox" className="mt-0.5 h-4 w-4" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span>
            {m.cart.agreeBefore}
            <Link href="/terms" target="_blank" className="font-bold text-brand-blue underline">
              {m.cart.agreeTerms}
            </Link>
            {m.cart.agreeAnd}
            <Link href="/returns" target="_blank" className="font-bold text-brand-blue underline">
              {m.cart.agreeReturns}
            </Link>
            {m.cart.agreeAfter}
          </span>
        </label>

        <button
          type="button"
          onClick={onCheckout}
          disabled={checkingOut || !delivery.allowed || !paymentMethod}
          className="mt-5 w-full rounded-full bg-brand-orange py-3 font-bold text-white transition hover:bg-brand-orange-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {checkingOut
            ? m.cart.redirecting
            : delivery.allowed
              ? m.cart.pay
              : fmt(m.cart.minOrder, { min: formatPrice(MIN_ORDER_AMD) })}
        </button>
        {message ? <p className="mt-2 text-sm text-red-600">{message}</p> : null}
      </div>
    </div>
  );
}
