import { getPageMetadata } from "@/lib/seo/data";
import { LandingRoute } from "@/components/fovestta/LandingRoute";

export async function generateMetadata() {
  return getPageMetadata("/hrms-software-delhi-ncr");
}

export default function HrmsSoftwareDelhiNcrPage() {
  return <LandingRoute path="/hrms-software-delhi-ncr" />;
}
