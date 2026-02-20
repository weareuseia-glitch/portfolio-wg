import { blogArticles } from "@/data/blog";
import ArticleClient from "./ArticleClient";

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleClient slug={slug} />;
}
