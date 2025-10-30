"use client";

import { useRouter } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { Article } from "@/lib/types";
import { updateArticleAction } from "./actions";

interface EditArticleClientProps {
  article: Article;
  articleId: string;
}

export default function EditArticleClient({ article, articleId }: EditArticleClientProps) {
  const router = useRouter();

  const handleSubmit = async (data: any) => {
    await updateArticleAction(articleId, data);
    router.push("/admin/articles");
    router.refresh();
  };

  return <ArticleForm article={article} onSubmit={handleSubmit} />;
}
