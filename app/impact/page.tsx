import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Impact Report" };

export default function Page() {
  return <PageRenderer page="impact" />;
}
