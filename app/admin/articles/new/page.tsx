"use client";

import { useRouter } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { createArticleAction } from "./actions";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewArticlePage() {
  const router = useRouter();

  const handleSubmit = async (data: any) => {
    await createArticleAction(data);
    router.push("/admin/articles");
    router.refresh();
  };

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
        <h1 className="text-3xl font-bold mb-2">Create New Article</h1>
        <p className="text-muted-foreground">
          Add a new article to your news website
        </p>
      </div>

      <div className="bg-card rounded-lg border shadow-sm p-8">
        <ArticleForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
