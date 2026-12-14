import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "How We Work" };

export default function Page() {
  return <PageRenderer page="ourProcess" />;
}
