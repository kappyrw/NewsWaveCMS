"use server";

import { deleteArticle, getArticleById } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function deleteArticleAction(id: string) {
  const article = getArticleById(id);
  
  if (!article) {
    return false;
  }
  
  const articleSlug = article.slug;
  const articleCategory = article.category;
  
  const success = deleteArticle(id);
  
  if (success) {
    revalidatePath("/");
    revalidatePath("/admin/articles");
    revalidatePath("/search");
    revalidatePath(`/article/${articleSlug}`);
    revalidatePath(`/category/${articleCategory.toLowerCase()}`);
    revalidatePath(`/category/${articleCategory}`);
  }
  
  return success;
}
