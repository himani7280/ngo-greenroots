import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Our Partners" };

export default function Page() {
  return <PageRenderer page="ourPartners" />;
}
