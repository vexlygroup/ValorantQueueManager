import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Users, X } from "lucide-react";
import { useState } from "react";

interface Map {
  id: string;
  name: string;
  image?: string;
  isVetoed: boolean;
  vetoedBy?: "teamA" | "teamB";
}

interface Player {
  id: string;
  name: string;
  team: "A" | "B";
  isConnected: boolean;
  badges?: string[];
}

export default function MapVoting() {
  const [selectedMap, setSelectedMap] = useState<string | null>(null);

  const maps: Map[] = [
    { id: "1", name: "de_dust2", isVetoed: false },
    { id: "2", name: "de_mirage", isVetoed: true, vetoedBy: "teamA" },
    { id: "3", name: "de_train", isVetoed: true, vetoedBy: "teamB" },
    { id: "4", name: "de_mirage", isVetoed: false },
    { id: "5", name: "de_overpass", isVetoed: false },
    { id: "6", name: "de_vetado", isVetoed: true, vetoedBy: "teamA" },
    { id: "7", name: "de_inferno", isVetoed: false },
    { id: "8", name: "de_unused", isVetoed: false }
  ];

  const teamAPlayers: Player[] = [
    { id: "1", name: "pava", team: "A", isConnected: true, badges: ["VETERANO", "BEST"] },
    { id: "2", name: "p334r", team: "A", isConnected: true },
    { id: "3", name: "p334r", team: "A", isConnected: false },
    { id: "4", name: "francisco", team: "A", isConnected: false },
    { id: "5", name: "GQn~", team: "A", isConnected: false }
  ];

  const teamBPlayers: Player[] = [
    { id: "6", name: "Player6", team: "B", isConnected: false },
    { id: "7", name: "Player7", team: "B", isConnected: false },
    { id: "8", name: "Player8", team: "B", isConnected: false },
    { id: "9", name: "Player9", team: "B", isConnected: false },
    { id: "10", name: "Player10", team: "B", isConnected: false }
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Team A */}
      <div className="w-48 border-r border-border bg-card/30 p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
          <div className="h-8 w-8 rounded-full bg-destructive/20 border border-destructive flex items-center justify-center">
            <Users className="h-4 w-4 text-destructive" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-foreground">Time pava</h3>
            <p className="text-[10px] text-muted-foreground">0 min, vETO</p>
          </div>
        </div>

        <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2 font-semibold">
          VETERANO • BEST
        </div>

        <div className="space-y-2">
          {teamAPlayers.map((player) => (
            <div
              key={player.id}
              className="flex items-center gap-2 p-2 rounded bg-background/50 border border-border"
            >
              <div className="h-7 w-7 rounded-full bg-card border border-card-border flex items-center justify-center">
                <span className="text-xs font-bold text-muted-foreground">
                  {player.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-foreground truncate block">
                  {player.name}
                </span>
              </div>
              {player.isConnected ? (
                <div className="h-2 w-2 rounded-full bg-chart-4" />
              ) : (
                <div className="h-2 w-2 rounded-full bg-destructive" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-background/95">
        {/* Header */}
        <div className="border-b border-border bg-card/50 p-4">
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground uppercase tracking-tight">
                GAMERSCLUB
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="font-bold text-foreground">DESAFIO #25277642</span>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs" data-testid="badge-challenge-xp">
                  DESAFIO XP
                </Badge>
                <Badge variant="outline" className="text-xs" data-testid="badge-activate">
                  Ativar
                </Badge>
              </div>
              <Badge className="h-5 w-7 px-0 justify-center text-[9px] bg-chart-4 border-chart-4">
                BR
              </Badge>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border bg-card/30 px-4">
          <Tabs value="maps" className="w-full">
            <TabsList className="grid grid-cols-3 h-10 bg-transparent border-0">
              <TabsTrigger 
                value="ready"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-medium uppercase text-xs rounded-none"
                data-testid="tab-ready"
              >
                Ready
              </TabsTrigger>
              <TabsTrigger 
                value="maps"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-bold uppercase text-xs rounded-none"
                data-testid="tab-maps"
              >
                Veto de Mapas
              </TabsTrigger>
              <TabsTrigger 
                value="play"
                disabled
                className="font-medium uppercase text-xs text-muted-foreground rounded-none"
                data-testid="tab-play"
              >
                Jogar
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Map Grid */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="max-w-5xl w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">
              Aguarde enquanto os capitães dos times vetam os mapas.
            </p>

            <div className="grid grid-cols-4 gap-4">
              {maps.map((map) => (
                <Card
                  key={map.id}
                  className={`relative overflow-hidden cursor-pointer border-2 transition-all ${
                    map.isVetoed
                      ? 'border-border opacity-50'
                      : selectedMap === map.id
                      ? 'border-primary ring-2 ring-primary/30'
                      : 'border-card-border hover-elevate'
                  }`}
                  onClick={() => !map.isVetoed && setSelectedMap(map.id)}
                  data-testid={`map-${map.id}`}
                >
                  <div className="aspect-[3/2] relative bg-gradient-to-br from-card via-muted to-card flex items-center justify-center">
                    {map.image ? (
                      <img src={map.image} alt={map.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-muted-foreground opacity-20">
                        {map.name.substring(3, 5).toUpperCase()}
                      </span>
                    )}

                    {map.isVetoed && (
                      <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full bg-destructive flex items-center justify-center">
                          <X className="h-10 w-10 text-destructive-foreground" />
                        </div>
                      </div>
                    )}

                    {!map.isVetoed && map.id === "5" && (
                      <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-primary/90 backdrop-blur-sm">
                        <span className="text-[10px] font-bold text-primary-foreground uppercase">
                          Mapa da Semana
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-2 bg-card">
                    <p className={`text-xs font-semibold text-center ${
                      map.isVetoed ? 'text-muted-foreground line-through' : 'text-foreground'
                    }`}>
                      {map.name}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="border-t border-border bg-card/30 p-3">
          <div className="flex items-center justify-between max-w-5xl mx-auto text-xs text-muted-foreground">
            <span>Partida: Envie uma mensagem...</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-card px-3 py-1.5 rounded border border-border">
                <Users className="h-3 w-3" />
                <span className="font-semibold">Missões</span>
                <span className="text-foreground">0/9</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Team B */}
      <div className="w-48 border-l border-border bg-card/30 p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
          <div className="h-8 w-8 rounded-full bg-chart-2/20 border border-chart-2 flex items-center justify-center">
            <Users className="h-4 w-4 text-chart-2" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-foreground">THE DANCER</h3>
            <p className="text-[10px] text-muted-foreground">vETO</p>
          </div>
        </div>

        <div className="space-y-2">
          {teamBPlayers.map((player) => (
            <div
              key={player.id}
              className="flex items-center gap-2 p-2 rounded bg-background/50 border border-border"
            >
              <div className="h-7 w-7 rounded-full bg-card border border-card-border flex items-center justify-center">
                <span className="text-xs font-bold text-muted-foreground">
                  {player.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-foreground truncate block">
                  {player.name}
                </span>
              </div>
              {player.isConnected ? (
                <div className="h-2 w-2 rounded-full bg-chart-4" />
              ) : (
                <div className="h-2 w-2 rounded-full bg-destructive" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-xs font-semibold text-foreground mb-1">Tom Muso</div>
          <div className="flex items-center gap-1 mb-2">
            <div className="h-2 w-2 rounded-full bg-destructive" />
            <div className="h-2 w-2 rounded-full bg-chart-4" />
            <div className="h-2 w-2 rounded-full bg-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
