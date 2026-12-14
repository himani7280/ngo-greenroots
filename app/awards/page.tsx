import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Awards & Recognition" };

export default function Page() {
  return <PageRenderer page="awards" />;
}
