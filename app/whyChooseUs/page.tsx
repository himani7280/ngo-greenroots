import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Why Choose Us" };

export default function Page() {
  return <PageRenderer page="whyChooseUs" />;
}
