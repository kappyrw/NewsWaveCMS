import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import { getArticleBySlug, getAllArticles } from "@/lib/data";
import { formatDate, getReadingTime } from "@/lib/utils";
import { Calendar, User, Clock, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | Daily News`,
    description: article.excerpt,
    keywords: [article.category, article.author, "news"],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getAllArticles()
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <article className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="relative h-96">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="p-8">
              <div className="mb-4">
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded text-sm font-medium">
                  {article.category}
                </span>
              </div>

              <h1 className="text-4xl font-bold mb-4">{article.title}</h1>

              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6 pb-6 border-b">
                <div className="flex items-center gap-2">
                  <Image
                    src={article.authorImage}
                    alt={article.author}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-medium text-gray-900">
                      <User className="w-4 h-4" />
                      {article.author}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {formatDate(article.publishedAt)}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {getReadingTime(article.content)} min read
                </div>
              </div>

              <div className="text-lg text-gray-700 leading-relaxed prose prose-lg max-w-none">
                <p className="text-xl font-medium mb-6">{article.excerpt}</p>
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </div>

              {relatedArticles.length > 0 && (
                <div className="mt-12 pt-8 border-t">
                  <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.id}
                        href={`/article/${related.slug}`}
                        className="group"
                      >
                        <div className="relative h-32 rounded overflow-hidden mb-2">
                          <Image
                            src={related.image}
                            alt={related.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <h4 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                          {related.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          <div>
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
