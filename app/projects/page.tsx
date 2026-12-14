import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Field Projects" };

export default function Page() {
  return <PageRenderer page="projects" />;
}
