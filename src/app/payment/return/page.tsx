import { Suspense } from "react";
import PaymentReturn from "./payment-return";

export const metadata = { title: "Payment — Doggy's Shop" };

export default function PaymentReturnPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16 text-center">
      <Suspense fallback={null}>
        <PaymentReturn />
      </Suspense>
    </div>
  );
}
