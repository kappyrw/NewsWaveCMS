"use client";

import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { categories } from "@/lib/data";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="bg-primary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span>{new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
            </div>
            <Link href="/admin" className="hover:underline">
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-3xl font-bold text-primary">
            Daily <span className="text-secondary">News</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full flex-1 max-w-md mx-8">
            <Search className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none flex-1"
            />
          </form>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <nav className="border-t">
        <div className="container mx-auto px-4">
          <ul className={`${mobileMenuOpen ? "block" : "hidden"} md:flex md:items-center md:gap-8 py-4`}>
            <li>
              <Link href="/" className="block py-2 hover:text-primary font-medium">
                Home
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/category/${category.toLowerCase()}`}
                  className="block py-2 hover:text-primary"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t p-4">
          <form onSubmit={handleSearch} className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
            <Search className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none flex-1"
            />
          </form>
        </div>
      )}
    </header>
  );
}
