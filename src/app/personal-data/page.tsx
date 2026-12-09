import LegalPage, { legalMetadata } from "@/components/legal-page";

export const generateMetadata = () => legalMetadata("personal-data");

export default function Page() {
  return <LegalPage slug="personal-data" />;
}
