import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export async function generateMetadata() {
  return pageMeta("/legal", "Legal Information", "Company and legal information for Versiert Solutions LLP.");
}

export default function Page() {
  return <LegalPage path="/legal" title="Legal Information" k="legalInfo" />;
}
