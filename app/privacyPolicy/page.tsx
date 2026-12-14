import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <PageRenderer page="privacyPolicy" />;
}
