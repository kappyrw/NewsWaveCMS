"use server";

import { createArticle } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function createArticleAction(data: any) {
  const article = createArticle(data);
  
  revalidatePath("/");
  revalidatePath("/admin/articles");
  revalidatePath(`/article/${article.slug}`);
  revalidatePath(`/category/${article.category.toLowerCase()}`);
  revalidatePath(`/category/${article.category}`);
  revalidatePath("/search");
  
  return article;
}
