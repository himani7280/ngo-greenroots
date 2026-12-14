import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Our Programs" };

export default function Page() {
  return <PageRenderer page="service" />;
}
