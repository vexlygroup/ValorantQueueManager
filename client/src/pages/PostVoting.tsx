import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Users, Server } from "lucide-react";

interface Player {
  id: string;
  name: string;
  team: "A" | "B";
  isConnected: boolean;
}

export default function PostVoting() {
  const teamAPlayers: Player[] = [
    { id: "1", name: "pava", team: "A", isConnected: true },
    { id: "2", name: "p334r", team: "A", isConnected: true },
    { id: "3", name: "p334r", team: "A", isConnected: true },
    { id: "4", name: "francisco", team: "A", isConnected: false },
    { id: "5", name: "GQn~", team: "A", isConnected: false }
  ];

  const teamBPlayers: Player[] = [
    { id: "6", name: "GQn~", team: "B", isConnected: false },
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
              <span className="font-bold text-foreground">DESAFIO #25277842</span>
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
          <Tabs value="play" className="w-full">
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
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-medium uppercase text-xs rounded-none"
                data-testid="tab-maps"
              >
                Veto de Mapas
              </TabsTrigger>
              <TabsTrigger 
                value="play"
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary font-bold uppercase text-xs rounded-none"
                data-testid="tab-play"
              >
                Jogar
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="max-w-2xl w-full space-y-6">
            {/* Server Info */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Server className="h-5 w-5 text-chart-2" />
                <span className="text-sm font-semibold text-muted-foreground">
                  Entrar no servidor:
                </span>
                <Badge className="bg-muted text-foreground border-0 font-mono">
                  <Server className="h-3 w-3 mr-1" />
                </Badge>
              </div>

              <Button
                size="lg"
                className="w-full max-w-md h-14 uppercase font-bold tracking-wide bg-[#F6B81E] hover:bg-[#F6B81E]/90 text-background border-0 gap-2 text-base"
                data-testid="button-join-server"
              >
                <Server className="h-5 w-5" />
                Entrar no Servidor
              </Button>

              <p className="text-xs text-muted-foreground mt-3">
                Partida liberada. Aqui atento ao tempo de warmup do servidor, pois se atinge o
                <br />
                tempo máximo, os jogadores podem ser punidos.
              </p>
            </div>

            {/* Map Preview */}
            <Card className="overflow-hidden border-2 border-card-border bg-card">
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground uppercase">
                    MAPA DA PARTIDA: <span className="text-primary">de_dust2</span>
                  </h3>
                  <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/30 text-xs uppercase">
                    MM1
                  </Badge>
                </div>
              </div>

              {/* Map Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-card via-muted to-card flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-10" />
                <span className="text-6xl font-bold text-muted-foreground opacity-20 z-10">
                  DUST2
                </span>
              </div>

              {/* Custom Maps Info */}
              <div className="p-4 bg-chart-4/5 border-t border-chart-4/20">
                <div className="flex items-start gap-3">
                  <Download className="h-5 w-5 text-chart-4 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-chart-4 uppercase">
                      Mapas e customizações Gamers Club
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Faça o download do servidor do Workshop da Steam e outros arquivos
                      necessários. É permitido adicionar/alterar os arquivos de download no
                      console em desenvolvimento.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Bottom Info */}
            <div className="text-center">
              <p className="text-xs font-bold text-foreground uppercase tracking-wide">
                Confira alguns{" "}
                <span className="text-primary">#SLOTS</span>{" "}
                da Academy e se prepare para a sua partida
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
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
