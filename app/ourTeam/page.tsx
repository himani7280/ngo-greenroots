import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Our Team" };

export default function Page() {
  return <PageRenderer page="ourTeam" />;
}
