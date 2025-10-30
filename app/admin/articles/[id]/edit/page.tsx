import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/data";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import EditArticleClient from "./EditArticleClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: PageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/articles"
        className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Edit Article</h1>
        <p className="text-muted-foreground">
          Update the article information
        </p>
      </div>

      <div className="bg-card rounded-lg border shadow-sm p-8">
        <EditArticleClient article={article} articleId={id} />
      </div>
    </div>
  );
}
