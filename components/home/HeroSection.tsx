"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-80px)] flex items-center relative bg-gradient-to-br from-violet-50 via-white to-indigo-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#8b5cf6_0.8px,transparent_1px)] bg-[length:50px_50px] opacity-10"></div>

      <div className="mx-auto max-w-6xl px-4 py-12 md:py-0 text-center relative z-10">

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-gray-900 leading-[1.1]">
          Partage tes notes.<br />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Réussis ensemble.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-gray-600">
          La communauté où les étudiants partagent cours, fiches, vidéos et astuces 
          pour s’entraider et exceller dans leurs études.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="h-14 px-8 text-base bg-violet-600 hover:bg-violet-700 hover:scale-105 transition-all shadow-lg group"
          >
            Découvrir les ressources
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition" />
          </Button>

          <Button 
            size="lg" 
            variant="outline" 
            className="h-14 px-8 text-base hover:bg-white group"
          >
            <Play className="mr-2 group-hover:scale-110 transition" />
            Voir la démo
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 flex justify-center gap-10 md:gap-16 text-left">
          <div>
            <p className="text-4xl font-semibold text-gray-900">12,4k</p>
            <p className="text-gray-500">Étudiants</p>
          </div>
          <div>
            <p className="text-4xl font-semibold text-gray-900">920+</p>
            <p className="text-gray-500">Ressources</p>
          </div>
          <div>
            <p className="text-4xl font-semibold text-gray-900">4.9</p>
            <p className="text-gray-500">Note</p>
          </div>
        </div>
      </div>
    </section>
  );
}