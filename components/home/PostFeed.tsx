"use client";

import { useMemo, useState } from "react";
import CategoryFilter from "./CategoryFilter";
import PostCard from "./PostCard";
import { mockPosts } from "@/lib/mockPosts";
import { Search, TrendingUp } from "lucide-react";

export default function PostFeed() {
  const [category, setCategory] = useState<string>("Toutes");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    let posts = mockPosts;

    // Filtre par catégorie
    if (category !== "Toutes") {
      posts = posts.filter((post) => post.category === category);
    }

    // Filtre par recherche
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      posts = posts.filter((post) =>
        post.title.toLowerCase().includes(term) ||
        post.description?.toLowerCase().includes(term) ||
        post.author?.name?.toLowerCase().includes(term)   // ← FIXED
      );
    }

    return posts;
  }, [category, searchTerm]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-violet-600" size={28} />
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Ressources récentes
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Découvrez ce que la communauté partage en ce moment
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher des notes, cours, fiches..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-10">
        <CategoryFilter active={category} onChange={setCategory} />
      </div>

      {/* Content */}
      {filteredPosts.length === 0 ? (
        <div className="py-20 text-center">
          <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            🔍
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun résultat trouvé</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Nous n’avons pas trouvé de ressources correspondant à ta recherche.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPosts.map((post, index) => (
            <div
              key={post.id}
              className="animate-in fade-in slide-in-from-bottom-6"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}

      {/* Load More Button (optionnel) */}
      {filteredPosts.length > 0 && (
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border border-gray-300 hover:border-violet-300 hover:text-violet-600 rounded-2xl font-medium transition-all hover:shadow">
            Charger plus de ressources
          </button>
        </div>
      )}
    </section>
  );
}