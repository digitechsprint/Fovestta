import { getPageMetadata } from "@/lib/seo/data";
import { LandingRoute } from "@/components/fovestta/LandingRoute";

export async function generateMetadata() {
  return getPageMetadata("/hrms-software-noida");
}

export default function HrmsSoftwareNoidaPage() {
  return <LandingRoute path="/hrms-software-noida" />;
}
