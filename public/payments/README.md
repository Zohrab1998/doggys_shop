# Payment logos

Put the official logo files here, with exactly these names:

- `visa.svg` (or .png)
- `mastercard.svg` (or .png)
- `arca.svg` (or .png)
- `idram.svg` (or .png)

Ask your bank (Visa, Mastercard, ArCa) and Idram for the official files. Then list each file in
`src/components/payment-logos.tsx` (the `file` field). Until a file is listed there, the footer
shows that payment method's name as plain text instead.
