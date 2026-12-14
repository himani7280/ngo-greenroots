import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getProject } from "@/data/data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.projects.items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getProject(slug);
  return item ? { title: item.title, description: item.summary } : { title: "Not found" };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) notFound();
  return <PageRenderer page="projectDetail" slug={slug} hero={{ title: item.title, subtitle: item.summary, image: item.image }} />;
}
