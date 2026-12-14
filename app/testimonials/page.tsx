import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Voices of Change" };

export default function Page() {
  return <PageRenderer page="testimonials" />;
}
