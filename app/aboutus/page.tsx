import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";

export const metadata: Metadata = { title: "About Us" };

export default function Page() {
  return <PageRenderer page="aboutus" />;
}
