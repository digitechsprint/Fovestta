import { getPageMetadata } from "@/lib/seo/data";
import { LandingRoute } from "@/components/fovestta/LandingRoute";

export async function generateMetadata() {
  return getPageMetadata("/payroll-software-noida");
}

export default function PayrollSoftwareNoidaPage() {
  return <LandingRoute path="/payroll-software-noida" />;
}
