"use server";

import { updateArticle } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function updateArticleAction(id: string, data: any) {
  const result = updateArticle(id, data);
  
  if (result) {
    revalidatePath("/");
    revalidatePath("/admin/articles");
    revalidatePath(`/article/${result.slug}`);
    revalidatePath(`/category/${result.category.toLowerCase()}`);
    revalidatePath(`/category/${result.category}`);
    revalidatePath("/search");
  }
  
  return result;
}
