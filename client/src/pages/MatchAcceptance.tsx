import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Users } from "lucide-react";
import { useState, useEffect } from "react";

interface Player {
  id: string;
  name: string;
  avatar?: string;
  isReady: boolean;
}

export default function MatchAcceptance() {
  const [timeLeft, setTimeLeft] = useState(56);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const teamAPlayers: Player[] = [
    { id: "1", name: "pava", isReady: true },
    { id: "2", name: "p334r", isReady: true },
    { id: "3", name: "p334r", isReady: false },
    { id: "4", name: "Etin3chen", isReady: false },
    { id: "5", name: "GQn~", isReady: false }
  ];

  const teamBPlayers: Player[] = [
    { id: "6", name: "Player6", isReady: false },
    { id: "7", name: "Player7", isReady: false },
    { id: "8", name: "Player8", isReady: false },
    { id: "9", name: "Player9", isReady: false },
    { id: "10", name: "Player10", isReady: false }
  ];

  const allPlayers = [...teamAPlayers, ...teamBPlayers];
  const readyCount = allPlayers.filter(p => p.isReady).length;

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
              {player.isReady && (
                <div className="h-4 w-4 rounded-full bg-chart-4 flex items-center justify-center">
                  <Check className="h-3 w-3 text-background" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center bg-background/95">
        <div className="max-w-lg w-full space-y-6 px-4">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground uppercase tracking-tight">
              GAMERSCLUB
            </span>
          </div>

          {/* Tabs */}
          <Tabs value="ready" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-10 bg-card border border-border">
              <TabsTrigger 
                value="ready" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase text-xs"
                data-testid="tab-ready"
              >
                Ready
              </TabsTrigger>
              <TabsTrigger 
                value="veto" 
                disabled
                className="font-medium uppercase text-xs text-muted-foreground"
                data-testid="tab-veto"
              >
                Veto de Mapas
              </TabsTrigger>
              <TabsTrigger 
                value="play" 
                disabled
                className="font-medium uppercase text-xs text-muted-foreground"
                data-testid="tab-play"
              >
                Jogar
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Confirmation Card */}
          <Card className="p-8 border-2 border-card-border bg-card">
            <div className="text-center space-y-6">
              <div>
                <h2 className="text-xl font-bold text-foreground uppercase tracking-wide mb-2">
                  Confirme sua presença
                </h2>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">
                  Aguardando jogadores...
                </p>
              </div>

              {/* Player Ready Indicators */}
              <div className="flex items-center justify-center gap-2 flex-wrap py-4">
                {allPlayers.map((player) => (
                  <div
                    key={player.id}
                    className={`h-8 w-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      player.isReady
                        ? 'bg-chart-4 border-chart-4'
                        : 'bg-background border-border'
                    }`}
                    title={`${player.name} - ${player.isReady ? 'Pronto' : 'Aguardando'}`}
                  >
                    {player.isReady && (
                      <Check className="h-4 w-4 text-background" />
                    )}
                  </div>
                ))}
              </div>

              {/* Ready Button */}
              <Button
                size="lg"
                className={`w-full uppercase font-bold tracking-wide h-12 ${
                  isReady
                    ? 'bg-chart-4 hover:bg-chart-4/90 text-background'
                    : 'bg-primary hover:bg-primary/90'
                }`}
                onClick={() => setIsReady(!isReady)}
                data-testid="button-ready"
              >
                {isReady ? (
                  <span className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    Pronto
                  </span>
                ) : (
                  'Ready'
                )}
              </Button>

              {/* Timer */}
              <div className="pt-2">
                <p className="text-xs text-muted-foreground mb-1">Tempo restante</p>
                <p className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-destructive' : 'text-chart-2'}`}>
                  00:{timeLeft.toString().padStart(2, '0')}
                </p>
              </div>

              {/* Ready Count */}
              <div className="text-xs text-muted-foreground">
                {readyCount}/10 jogadores prontos
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Right Sidebar - Team B */}
      <div className="w-48 border-l border-border bg-card/30 p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
          <div className="h-8 w-8 rounded-full bg-chart-2/20 border border-chart-2 flex items-center justify-center">
            <Users className="h-4 w-4 text-chart-2" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-foreground">Time adversário</h3>
            <p className="text-[10px] text-muted-foreground">0 min, vETO</p>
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
              {player.isReady && (
                <div className="h-4 w-4 rounded-full bg-chart-4 flex items-center justify-center">
                  <Check className="h-3 w-3 text-background" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
