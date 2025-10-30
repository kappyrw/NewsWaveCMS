import Link from "next/link";
import Image from "next/image";
import { getTrendingArticles } from "@/lib/data";
import { TrendingUp } from "lucide-react";

export default function Sidebar() {
  const trending = getTrendingArticles();

  return (
    <aside className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="flex items-center gap-2 text-xl font-bold mb-4">
          <TrendingUp className="w-5 h-5 text-secondary" />
          Trending Stories
        </h3>
        <div className="space-y-4">
          {trending.map((article, index) => (
            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="flex gap-3 group"
            >
              <span className="text-3xl font-bold text-gray-200 group-hover:text-primary transition-colors">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h4 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h4>
                <p className="text-sm text-gray-500 mt-1">{article.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-primary to-blue-700 rounded-lg shadow-sm p-6 text-white">
        <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
        <p className="mb-4 text-sm opacity-90">
          Get the latest news delivered directly to your inbox.
        </p>
        <form className="space-y-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 rounded bg-white/20 backdrop-blur border border-white/30 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            type="submit"
            className="w-full bg-white text-primary px-4 py-2 rounded font-medium hover:bg-gray-100 transition-colors"
          >
            Subscribe Now
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-xl font-bold mb-4">Follow Us</h3>
        <div className="grid grid-cols-2 gap-3">
          <a
            href="#"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded hover:bg-blue-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </a>
          <a
            href="#"
            className="flex items-center justify-center gap-2 bg-sky-500 text-white px-4 py-3 rounded hover:bg-sky-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
            Twitter
          </a>
        </div>
      </div>
    </aside>
  );
}
