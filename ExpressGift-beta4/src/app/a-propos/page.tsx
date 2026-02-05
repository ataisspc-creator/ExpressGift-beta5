"use client";

import { Gift, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden flex flex-col">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="relative w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">ExpressGift</h1>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-white/5">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className={`max-w-3xl w-full text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="mb-8 inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-medium">Transparence & Qualité</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Comment on fait{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              ca ?
            </span>
          </h2>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-50" />
            <div className="relative bg-slate-900/50 border border-white/10 p-8 md:p-12 rounded-2xl backdrop-blur-xl">
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Alors comment on fait ?
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed text-left md:text-center">
                Notre site propose la vente de cartes cadeaux récupérées gratuitement, notamment via des partenariats, des promotions ou des cartes proches de leur date d’expiration. Plutôt que d’être perdues ou inutilisées, ces cartes sont revalorisées et mises à disposition sur notre plateforme. Chaque carte est vérifiée afin de garantir sa validité et son bon fonctionnement.
              </p>
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <Sparkles className="w-6 h-6 text-purple-400 mx-auto mb-3" />
                  <p className="text-white font-medium">Partenariats</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <Gift className="w-6 h-6 text-blue-400 mx-auto mb-3" />
                  <p className="text-white font-medium">Promotions</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-3" />
                  <p className="text-white font-medium">Vérifié</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-900/30 py-6 text-center">
        <p className="text-slate-500 text-sm">ExpressGift - Transparence & Fiabilité</p>
      </footer>
    </div>
  );
}
