import Link from "next/link";
import { getAllArticles } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit } from "lucide-react";
import { formatDate } from "@/lib/utils";
import DeleteArticleButton from "./DeleteArticleButton";

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">All Articles</h1>
          <p className="text-muted-foreground">
            Manage all your news articles
          </p>
        </div>
        <Link href="/admin/articles/new">
          <Button size="lg">
            <PlusCircle className="w-5 h-5 mr-2" />
            New Article
          </Button>
        </Link>
      </div>

      <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold">Title</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Author</th>
                <th className="text-left p-4 font-semibold">Published</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-accent/50">
                  <td className="p-4">
                    <div className="font-medium">{article.title}</div>
                  </td>
                  <td className="p-4">
                    <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                      {article.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm">{article.author}</td>
                  <td className="p-4 text-sm">
                    {formatDate(article.publishedAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      {article.featured && (
                        <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                          Featured
                        </span>
                      )}
                      {article.trending && (
                        <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                          Trending
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/articles/${article.id}/edit`}>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      </Link>
                      <DeleteArticleButton articleId={article.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
