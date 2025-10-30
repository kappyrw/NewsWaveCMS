import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import Sidebar from "@/components/Sidebar";
import { searchArticles } from "@/lib/data";
import { Search } from "lucide-react";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

function SearchResults({ query }: { query: string }) {
  const results = searchArticles(query);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Search Results</h1>
        <p className="text-gray-600">
          Found {results.length} {results.length === 1 ? "article" : "articles"} for &quot;{query}&quot;
        </p>
      </div>

      {results.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-12 text-center">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">No articles found</p>
          <p className="text-gray-400">
            Try searching with different keywords
          </p>
        </div>
      )}
    </div>
  );
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q || "";

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Suspense fallback={<div>Loading...</div>}>
              <SearchResults query={query} />
            </Suspense>
          </div>

          <div>
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
