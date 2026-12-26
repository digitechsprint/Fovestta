import { getPageMetadata } from "@/lib/seo/data";
import { LandingRoute } from "@/components/fovestta/LandingRoute";

export async function generateMetadata() {
  return getPageMetadata("/attendance-management-software");
}

export default function AttendanceManagementSoftwarePage() {
  return <LandingRoute path="/attendance-management-software" />;
}
