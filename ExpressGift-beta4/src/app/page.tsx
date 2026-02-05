"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gift, Lock, Sparkles, Star, Zap, Gamepad2, Sword, Target, Trophy, Flame, MousePointer, Download, Terminal, Search, ChevronLeft, ChevronRight, Rocket, Ghost, Music, Camera, Crown, Info, MoreHorizontal, Settings2, Palette, ZapOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PASSWORD = "givway";

const themes = {
  purple: "from-slate-950 via-purple-950 to-slate-950",
  red: "from-slate-950 via-red-950 to-slate-950",
  blue: "from-slate-950 via-blue-950 to-slate-950",
  yellow: "from-slate-950 via-yellow-950 to-slate-950",
  green: "from-slate-950 via-emerald-950 to-slate-950",
};

const giftCards = [
  { 
    id: 1, 
    game: "Fortnite", 
    value: "1000 V-Bucks",
    gradient: "from-violet-600 via-purple-600 to-indigo-600",
    glow: "shadow-purple-500/50",
    icon: Zap,
  },
  { 
    id: 2, 
    game: "Roblox", 
    value: "800 Robux",
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    glow: "shadow-pink-500/50",
    icon: Gamepad2,
  },
  { 
    id: 3, 
    game: "Genshin Impact", 
    value: "300 Genesis Crystals",
    gradient: "from-cyan-400 via-sky-500 to-blue-600",
    glow: "shadow-cyan-500/50",
    icon: Sword,
  },
  { 
    id: 4, 
    game: "Valorant", 
    value: "1000 VP",
    gradient: "from-red-500 via-rose-500 to-pink-500",
    glow: "shadow-red-500/50",
    icon: Target,
  },
  { 
    id: 5, 
    game: "League of Legends", 
    value: "1380 RP",
    gradient: "from-amber-400 via-yellow-500 to-orange-500",
    glow: "shadow-yellow-500/50",
    icon: Trophy,
  },
  { 
    id: 6, 
    game: "Apex Legends", 
    value: "1000 Apex Coins",
    gradient: "from-orange-500 via-red-500 to-rose-600",
    glow: "shadow-orange-500/50",
    icon: Flame,
  },
  { 
    id: 7, 
    game: "Minecraft", 
    value: "1720 Tokens",
    gradient: "from-emerald-600 via-green-600 to-teal-600",
    glow: "shadow-emerald-500/50",
    icon: Rocket,
  },
  { 
    id: 8, 
    game: "Call of Duty", 
    value: "1100 CP",
    gradient: "from-slate-700 via-slate-800 to-black",
    glow: "shadow-slate-500/50",
    icon: Target,
  },
  { 
    id: 9, 
    game: "Overwatch 2", 
    value: "1000 Coins",
    gradient: "from-orange-400 via-orange-500 to-yellow-600",
    glow: "shadow-orange-400/50",
    icon: Ghost,
  },
  { 
    id: 10, 
    game: "Spotify", 
    value: "3 Mois Premium",
    gradient: "from-green-400 via-emerald-500 to-green-600",
    glow: "shadow-green-500/50",
    icon: Music,
  },
  { 
    id: 11, 
    game: "Steam", 
    value: "20€ Wallet",
    gradient: "from-blue-600 via-indigo-700 to-blue-900",
    glow: "shadow-blue-500/50",
    icon: Camera,
  },
  { 
    id: 12, 
    game: "Discord Nitro", 
    value: "1 Mois",
    gradient: "from-indigo-400 via-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/50",
    icon: Crown,
  },
];

function LoginPage({ onLogin, theme, animationsEnabled }: { onLogin: () => void; theme: string; animationsEnabled: boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD) {
      onLogin();
    } else {
      setError("Mot de passe incorrect");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const bgGradient = themes[theme as keyof typeof themes] || themes.purple;

  return (
    <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${bgGradient} p-4 relative overflow-hidden transition-colors duration-1000`}>
      {/* Animated background effects */}
      {animationsEnabled && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-spin-slow" />
        </div>
      )}

      {/* Floating particles */}
      {animationsEnabled && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-purple-400/30 rounded-full animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <Card className={`w-full max-w-md relative z-10 bg-slate-900/80 border border-purple-500/20 backdrop-blur-2xl shadow-2xl shadow-purple-500/10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${isShaking ? "animate-shake" : ""}`}>
        <CardHeader className="text-center pb-2">
          <div className="relative mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur opacity-50 animate-pulse" />
            <div className="relative w-20 h-20 bg-gradient-to-br from-purple-500 via-violet-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-slow">
              <Gift className="w-10 h-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent animate-shimmer">
            ExpressGift
          </CardTitle>
          <CardDescription className="text-slate-400 mt-2">
            Cartes cadeaux gratuites pour vos jeux favoris
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg blur opacity-30 group-focus-within:opacity-50 transition" />
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <Input
                    type="password"
                    placeholder="Entrez le mot de passe"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className="pl-11 h-12 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 focus:border-purple-500/50 rounded-lg"
                  />
                </div>
              </div>
              {error && (
                <p className="text-rose-400 text-sm text-center font-medium animate-pulse">{error}</p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 hover:from-purple-500 hover:via-violet-500 hover:to-blue-500 text-white font-semibold rounded-lg shadow-lg shadow-purple-500/25 transition-all hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
              Acceder aux cartes cadeaux
            </Button>
          </form>
        </CardContent>
      </Card>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        .animate-shimmer { 
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

function GiftCardStore({ theme, animationsEnabled, updateTheme, toggleAnimations }: { 
  theme: string; 
  animationsEnabled: boolean;
  updateTheme: (t: string) => void;
  toggleAnimations: () => void;
}) {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [optionClicks, setOptionClicks] = useState(0);
  const router = useRouter();
  const sessionId = useState(() => Math.random().toString(36).substring(7))[0];
  const startTime = useState(() => Date.now())[0];

  useEffect(() => {
    const logVisit = async () => {
      const duration = Math.floor((Date.now() - startTime) / 1000);
      try {
        await fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'visit', sessionId, duration })
        });
      } catch (e) {}
    };

    const interval = setInterval(logVisit, 10000);
    return () => {
      clearInterval(interval);
      logVisit();
    };
  }, [sessionId, startTime]);

  const handleCardClick = async (card: any) => {
    setSelectedCard(card.id);
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'click', cardName: card.game })
      });
    } catch (e) {}
  };

  const handleOptionClick = () => {
    const newClicks = optionClicks + 1;
    setOptionClicks(newClicks);
    if (newClicks >= 4) {
      router.push('/admin');
    }
  };

  const filteredCards = giftCards.filter(card => 
    card.game.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.value.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const CARDS_PER_PAGE = 6;
  const totalPages = Math.ceil(filteredCards.length / CARDS_PER_PAGE);
  const currentCards = filteredCards.slice(currentPage * CARDS_PER_PAGE, (currentPage + 1) * CARDS_PER_PAGE);

  useEffect(() => {
    setIsVisible(true);
    setVisibleCards([]);
    currentCards.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...new Set([...prev, index])]);
      }, 100 * index);
    });
  }, [currentPage, searchQuery]);

  const bgGradient = themes[theme as keyof typeof themes] || themes.purple;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} relative overflow-hidden transition-colors duration-1000`}>
      {/* Animated background */}
      {animationsEnabled && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl animate-spin-slow" />
        </div>
      )}

      {/* Floating particles */}
      {animationsEnabled && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/40 rounded-full animate-float"
              style={{
                left: `${10 + i * 12}%`,
                top: `${15 + (i % 4) * 20}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${4 + i * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Header */}
      <header className={`relative z-10 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"}`}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 -ml-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur opacity-50 animate-pulse" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform">
                  <Gift className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  ExpressGift
                </h1>
                <p className="text-slate-500 text-sm">Cartes cadeaux gratuites</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full max-w-md group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur opacity-20 group-focus-within:opacity-40 transition duration-500" />
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <Input
                  type="text"
                  placeholder="Rechercher un jeu ou une carte..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(0);
                  }}
                  className="w-full pl-12 h-12 bg-slate-900/80 border-white/10 text-white placeholder:text-slate-500 focus:border-purple-500/50 rounded-xl backdrop-blur-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* A Propos Button */}
              <Link href="/a-propos" className="hidden sm:block">
                <Button variant="outline" className="bg-slate-900/50 border-white/10 text-white hover:bg-purple-500/20 hover:border-purple-500/50 transition-all gap-2 rounded-xl h-12 px-6">
                  <Info className="w-5 h-5" />
                  À propos
                </Button>
              </Link>

              {/* Options Button */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleOptionClick}
                    className="bg-slate-900/50 border-white/10 text-white hover:bg-purple-500/20 hover:border-purple-500/50 transition-all rounded-xl h-12 w-12"
                  >
                    <MoreHorizontal className="w-6 h-6" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-slate-900 border-white/10 text-white w-56 p-2">
                  <DropdownMenuLabel className="text-slate-400">Options du site</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/5" />
                  
                  <div className="p-2">
                    <div className="flex items-center gap-2 mb-3 text-sm font-medium text-slate-300">
                      <Palette className="w-4 h-4" /> Couleur du fond
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {Object.keys(themes).map((t) => (
                        <button
                          key={t}
                          onClick={() => updateTheme(t)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            theme === t ? "border-white scale-110" : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                          style={{
                            background: t === 'purple' ? '#581c87' : 
                                       t === 'red' ? '#7f1d1d' : 
                                       t === 'blue' ? '#1e3a8a' : 
                                       t === 'yellow' ? '#713f12' : 
                                       '#064e3b'
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <DropdownMenuSeparator className="bg-white/5" />
                  
                  <DropdownMenuItem 
                    onClick={toggleAnimations}
                    className="flex items-center justify-between hover:bg-white/5 cursor-pointer rounded-lg py-3"
                  >
                    <div className="flex items-center gap-2">
                      {animationsEnabled ? <Settings2 className="w-4 h-4" /> : <ZapOff className="w-4 h-4" />}
                      <span>Animations</span>
                    </div>
                    <div className={`w-10 h-5 rounded-full transition-colors relative ${animationsEnabled ? 'bg-purple-500' : 'bg-slate-700'}`}>
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${animationsEnabled ? 'left-6' : 'left-1'}`} />
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className={`text-center mb-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choisissez votre{" "}
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent animate-shimmer">
              Carte Cadeau
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Selectionnez parmi notre collection exclusive de cartes cadeaux pour les meilleurs jeux free-to-play.
          </p>
        </div>

        {/* Navigation / Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mb-8 animate-fade-in">
            <Button
              variant="outline"
              size="icon"
              disabled={currentPage === 0}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="bg-slate-900/50 border-white/10 hover:bg-slate-800 text-white rounded-full disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentPage === i ? "bg-purple-500 w-8" : "bg-slate-700 hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              disabled={currentPage === totalPages - 1}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="bg-slate-900/50 border-white/10 hover:bg-slate-800 text-white rounded-full disabled:opacity-30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
              {currentCards.map((card, index) => {
              const IconComponent = card.icon;
              const isVisibleCard = visibleCards.includes(index);
              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  className={`group relative cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:-translate-y-2 ${
                    selectedCard === card.id ? "scale-[1.03] -translate-y-2" : ""
                  } ${isVisibleCard ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Glow effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${card.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-all duration-500 ${
                    selectedCard === card.id ? "opacity-60 animate-glow-pulse" : ""
                  }`} />
                  
                  {/* Card */}
                  <div className={`relative bg-slate-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-sm overflow-hidden h-48 transition-all duration-500 group-hover:border-white/30 group-hover:bg-slate-800/90 ${
                    selectedCard === card.id ? "border-white/30 bg-slate-800/90" : ""
                  }`}>
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                    
                    {/* Background icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-25 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                      <IconComponent className="w-32 h-32 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-between">
                      <div className="flex items-start justify-end">
                        <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-bold group-hover:bg-emerald-500/30 group-hover:scale-110 group-hover:animate-badge-pulse transition-all duration-300">
                          GRATUIT
                        </span>
                      </div>
                      
                      <div className="group-hover:translate-x-2 transition-transform duration-500">
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-shadow-glow transition-all duration-300">{card.game}</h3>
                        <p className={`text-lg font-semibold bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent group-hover:scale-105 origin-left transition-transform duration-300`}>
                          {card.value}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {selectedCard && (
          <div className="mt-12 text-center animate-fade-in">
            <div className="relative inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl blur opacity-50 animate-pulse" />
              <Button
                className="relative h-14 px-10 bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 hover:from-purple-500 hover:via-violet-500 hover:to-blue-500 text-white font-bold text-lg rounded-xl shadow-2xl shadow-purple-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <Gift className="w-6 h-6 mr-3 animate-bounce-slow" />
                Obtenir la carte cadeau
              </Button>
            </div>
          </div>
        )}

        {/* Tutorial Section */}
        <div className={`mt-24 mb-12 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Comment{" "}
              <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                ca marche ?
              </span>
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto">
              Suivez ces 3 etapes simples pour obtenir vos cartes cadeaux gratuites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative group hover:-translate-y-2 transition-all duration-300">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-slate-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-sm h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                    1
                  </div>
                  <MousePointer className="w-8 h-8 text-purple-400 group-hover:animate-bounce" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Suivez les instructions</h4>
                <p className="text-slate-400 text-sm">
                  A l&apos;aide des instructions de notre manager, continuez dans votre lancee pour debloquer l&apos;acces aux cartes.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group hover:-translate-y-2 transition-all duration-300" style={{ transitionDelay: "100ms" }}>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-blue-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-slate-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-sm h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                    2
                  </div>
                  <Download className="w-8 h-8 text-blue-400 group-hover:rotate-12 transition-transform" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Completez une offre</h4>
                <p className="text-slate-400 text-sm">
                  Choisissez une offre rapide a completer pour verifier que vous n&apos;etes pas un robot.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group hover:-translate-y-2 transition-all duration-300" style={{ transitionDelay: "200ms" }}>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-slate-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-sm h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                    3
                  </div>
                  <Terminal className="w-8 h-8 text-emerald-400 group-hover:animate-pulse" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Recevez votre code</h4>
                <p className="text-slate-400 text-sm">
                  Une fois la verification terminee, votre code cadeau s&apos;affichera instantanement sur votre ecran.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/5 bg-slate-950/80 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Gift className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">ExpressGift</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2024 ExpressGift. Tous droits reserves.
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Conditions</Link>
            <Link href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Confidentialite</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState("purple");
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("app-theme") || "purple";
    const savedAnims = localStorage.getItem("app-animations") !== "false";
    setTheme(savedTheme);
    setAnimationsEnabled(savedAnims);
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      const timer = setTimeout(() => {
        handleEnter();
      }, 2500); // 2.5 seconds to account for entry animation
      return () => clearTimeout(timer);
    }
  }, [isLoggedIn]);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsLoggedIn(true);
    }, 800); // Wait for exit animation
  };

  const updateTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("app-theme", newTheme);
  };

  const toggleAnimations = () => {
    setAnimationsEnabled(!animationsEnabled);
    localStorage.setItem("app-animations", String(!animationsEnabled));
  };

  if (!isLoggedIn) {
    return (
      <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 overflow-hidden transition-all duration-1000 ${isExiting ? "opacity-0 scale-110 blur-2xl" : "opacity-100"}`}>
        {/* Decorative Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%)]" />
        </div>

        <div className={`relative z-10 text-center px-6 transition-all duration-1000 transform ${isExiting ? "translate-y-[-100px] opacity-0" : "translate-y-0 opacity-100"}`}>
          <div className="mb-8 relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <Gift className="w-20 h-20 text-white relative animate-bounce-slow mx-auto" />
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            <span className="block text-white mb-2 animate-in fade-in slide-in-from-bottom-8 duration-700">Bienvenue sur</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto] inline-block animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              ExpressGift
            </span>
          </h1>

          <p className="text-xl md:text-3xl text-slate-300 font-medium mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            le site qui vous fera rêver
          </p>

          <button
            onClick={handleEnter}
            className="group relative px-12 py-5 bg-white text-slate-950 font-bold text-xl rounded-2xl transition-all hover:scale-110 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] active:scale-95 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Explorer
              <Rocket className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Global Styles for Animations */}
        <style jsx global>{`
          @keyframes shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-shimmer {
            background-size: 200% auto;
            animation: shimmer 4s linear infinite;
          }
          .animate-bounce-slow {
            animation: bounce-slow 3s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  return (
    <main className="animate-in fade-in zoom-in-95 duration-1000">
      <GiftCardStore 
        theme={theme} 
        animationsEnabled={animationsEnabled}
        updateTheme={updateTheme}
        toggleAnimations={toggleAnimations}
      />
    </main>
  );
}
