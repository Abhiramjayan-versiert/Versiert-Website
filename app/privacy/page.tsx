import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export async function generateMetadata() {
  return pageMeta("/privacy", "Privacy Policy", "How VERSIERT collects, uses and protects personal data.");
}

export default function Page() {
  return <LegalPage path="/privacy" title="Privacy Policy" k="privacy" />;
}
