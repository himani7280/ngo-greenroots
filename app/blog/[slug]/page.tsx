import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRenderer from "@/components/PageRenderer";
import { content, getPost } from "@/data/data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.blog.items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getPost(slug);
  return item ? { title: item.title, description: item.excerpt } : { title: "Not found" };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const item = getPost(slug);
  if (!item) notFound();
  return <PageRenderer page="blogDetail" slug={slug} hero={{ title: item.title, subtitle: item.excerpt, image: item.image }} />;
}
