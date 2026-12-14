import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "Mission & Vision" };

export default function Page() {
  return <PageRenderer page="MissionVision" />;
}
