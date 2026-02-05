"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Users, Clock, MousePointerClick } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Chargement...</div>;

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Dashboard Administrateur
          </h1>
          <Link href="/">
            <Button variant="outline" className="bg-slate-900/50 border-white/10 text-white hover:bg-slate-800">
              <ChevronLeft className="w-5 h-5 mr-2" />
              Retour au site
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-900/80 border-purple-500/20 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Visites Totales</CardTitle>
              <Users className="w-4 h-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalVisits || 0}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/80 border-purple-500/20 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Temps Moyen (s)</CardTitle>
              <Clock className="w-4 h-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(stats?.avgDuration || 0)}s</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/80 border-purple-500/20 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Total Clics</CardTitle>
              <MousePointerClick className="w-4 h-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats?.clicks?.reduce((acc: number, curr: any) => acc + parseInt(curr.count), 0) || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-900/80 border-purple-500/20 text-white">
          <CardHeader>
            <CardTitle>Clics par Carte Cadeau</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.clicks?.map((click: any) => (
                <div key={click.card_name} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                  <span className="font-medium">{click.card_name}</span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-bold">
                    {click.count} clics
                  </span>
                </div>
              ))}
              {(!stats?.clicks || stats.clicks.length === 0) && (
                <div className="text-center text-slate-500 py-8">Aucun clic enregistré</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
