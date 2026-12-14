import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Disclaimer" };

export default function Page() {
  return <PageRenderer page="disclaimer" />;
}
