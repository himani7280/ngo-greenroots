import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Plan a Field Visit" };

export default function Page() {
  return <PageRenderer page="bookVisit" />;
}
