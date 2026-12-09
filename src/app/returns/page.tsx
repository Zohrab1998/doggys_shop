import LegalPage, { legalMetadata } from "@/components/legal-page";

export const generateMetadata = () => legalMetadata("returns");

export default function Page() {
  return <LegalPage slug="returns" />;
}
