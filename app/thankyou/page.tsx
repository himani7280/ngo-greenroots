import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Thank You", robots: { index: false } };

export default function Page() {
  return <PageRenderer page="thankyou" />;
}
