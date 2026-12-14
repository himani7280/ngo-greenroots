import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return <PageRenderer page="termsConditions" />;
}
