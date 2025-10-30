"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { getAllArticles } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { FileText, PlusCircle, TrendingUp, Users } from "lucide-react";

export default function AdminDashboard() {
  const { data: session } = useSession();
  const articles = getAllArticles();

  const stats = [
    {
      label: "Total Articles",
      value: articles.length,
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "Featured",
      value: articles.filter((a) => a.featured).length,
      icon: TrendingUp,
      color: "bg-green-500",
    },
    {
      label: "Categories",
      value: 6,
      icon: Users,
      color: "bg-purple-500",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {session?.user?.name || "Admin"}!
          </h1>
          <p className="text-muted-foreground">
            Manage your news articles and content
          </p>
        </div>
        <Link href="/admin/articles/new">
          <Button size="lg">
            <PlusCircle className="w-5 h-5 mr-2" />
            New Article
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-card rounded-lg border p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-card rounded-lg border shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold">Recent Articles</h2>
        </div>
        <div className="divide-y">
          {articles.slice(0, 5).map((article) => (
            <div
              key={article.id}
              className="p-6 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{article.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-medium text-primary">
                      {article.category}
                    </span>
                    <span>{article.author}</span>
                    <span>
                      {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <Link href={`/admin/articles/${article.id}/edit`}>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 border-t">
          <Link href="/admin/articles">
            <Button variant="outline" className="w-full">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
