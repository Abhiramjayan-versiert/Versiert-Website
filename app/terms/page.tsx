import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export async function generateMetadata() {
  return pageMeta("/terms", "Terms & Conditions", "The terms for using the VERSIERT website.");
}

export default function Page() {
  return <LegalPage path="/terms" title="Terms & Conditions" k="terms" />;
}
