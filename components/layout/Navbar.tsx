"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-lg shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="flex items-center gap-1 text-2xl font-bold tracking-tighter hover:scale-105 transition-transform"
          >
            My<span className="text-violet-600">Vlogue</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input 
                placeholder="Rechercher un cours, une matière..." 
                className="pl-11 h-11 bg-gray-50 border-gray-200 focus:border-violet-500 rounded-full"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="hover:text-violet-600">Explorer</Button>
            <Link
            href="connexion"
              className="hover:text-violet-600"
            >Connexion</Link>
            <Button className="bg-violet-600 hover:bg-violet-700">Publier</Button>
          </nav>

          {/* Mobile 
          Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-6 border-t animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col gap-4 px-2">
              <Input placeholder="Rechercher..." className="rounded-full" />
              <Button variant="ghost" className="justify-start">Explorer</Button>
              <Button variant="ghost" className="justify-start">Connexion</Button>
              <Button className="bg-violet-600">Publier</Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}