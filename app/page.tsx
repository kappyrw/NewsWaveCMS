import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import Sidebar from "@/components/Sidebar";
import { getAllArticles, getFeaturedArticles } from "@/lib/data";

export default function Home() {
  const featured = getFeaturedArticles();
  const allArticles = getAllArticles();
  const latestArticles = allArticles.slice(0, 9);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        <section className="container mx-auto px-4 py-8">
          {featured.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {featured.slice(0, 2).map((article) => (
                <ArticleCard key={article.id} article={article} featured />
              ))}
            </div>
          )}
        </section>

        <section className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Latest News</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {latestArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            <div>
              <Sidebar />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
