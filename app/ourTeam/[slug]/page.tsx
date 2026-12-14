import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getMember } from "@/data/data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.team.members.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getMember(slug);
  return item ? { title: item.name, description: item.role } : { title: "Not found" };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const item = getMember(slug);
  if (!item) notFound();
  return <PageRenderer page="teamDetails" slug={slug} hero={{ title: item.name, subtitle: item.role }} />;
}
