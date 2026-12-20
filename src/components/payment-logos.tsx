/**
 * Payment method logos (the bank and Idram require them on the site).
 *
 * Official logo files go in /public/payments/. Set `file` once a method's file is there;
 * until then the method's name is shown as plain text.
 */
const METHODS: { name: string; file?: string }[] = [
  { name: "Visa" },
  { name: "Mastercard" },
  { name: "ArCa" },
  { name: "Idram" },
];

export default function PaymentLogos({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-bold tracking-widest text-sky-100/70 uppercase">{label}</span>
      {METHODS.map((method) => (
        <span
          key={method.name}
          className="flex h-9 min-w-16 items-center justify-center rounded-md bg-white px-2.5 shadow-sm"
          title={method.name}
        >
          {method.file ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/payments/${method.file}`} alt={method.name} className="h-6 w-auto max-w-20 object-contain" />
          ) : (
            <span className="text-xs font-extrabold text-slate-700">{method.name}</span>
          )}
        </span>
      ))}
    </div>
  );
}
