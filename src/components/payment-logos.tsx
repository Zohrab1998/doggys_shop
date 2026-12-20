/**
 * Payment method logos (the bank and Idram require them on the site). The files in
 * /public/payments/ are the official logos: Visa and Mastercard from their brand marks,
 * ArCa and Idram as published on arca.am and idram.am. Idram's logo has white lettering, so
 * it sits on a dark badge.
 */
const METHODS: { name: string; file: string; dark?: boolean }[] = [
  { name: "Visa", file: "visa.svg" },
  { name: "Mastercard", file: "mastercard.svg" },
  { name: "ArCa", file: "arca.svg" },
  { name: "Idram", file: "idram.svg", dark: true },
];

export default function PaymentLogos({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-bold tracking-widest text-sky-100/70 uppercase">{label}</span>
      {METHODS.map((method) => (
        <span
          key={method.name}
          className={`flex h-9 min-w-16 items-center justify-center rounded-md px-2.5 shadow-sm ${
            method.dark ? "bg-[#0d2238] ring-1 ring-white/20" : "bg-white"
          }`}
          title={method.name}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/payments/${method.file}`} alt={method.name} className="h-5 w-auto max-w-20 object-contain" />
        </span>
      ))}
    </div>
  );
}
