import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import PlayerRow from "@/components/PlayerRow";
import ChatMessage from "@/components/ChatMessage";
import MapTile from "@/components/MapTile";
import StatusBadge from "@/components/StatusBadge";
import { Shield, Swords, Clock } from "lucide-react";
import { useState } from "react";

export default function PreGame() {
  const [selectedMap, setSelectedMap] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(10);

  //todo: remove mock functionality
  const teamA = [
    { id: "1", name: "Zenon", points: 1250, isCaptain: true },
    { id: "2", name: "Player2", points: 980 },
    { id: "3", name: "Player3", points: 1100 },
    { id: "4", name: "Player4", points: 1050 },
    { id: "5", name: "Player5", points: 920 }
  ];

  const teamB = [
    { id: "6", name: "Enemy1", points: 1200 },
    { id: "7", name: "Enemy2", points: 1100 },
    { id: "8", name: "Enemy3", points: 950 },
    { id: "9", name: "Enemy4", points: 1150 },
    { id: "10", name: "Enemy5", points: 1000 }
  ];

  const maps = [
    { name: "Bind", votes: 3, isActive: true },
    { name: "Haven", votes: 5, isActive: true },
    { name: "Ascent", votes: 2, isActive: true },
    { name: "Split", votes: 0, isActive: true }
  ];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-chart-2 flex items-center justify-center">
              <Clock className="h-5 w-5 text-background" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground uppercase tracking-tight">
                Pré-Game
              </h1>
              <p className="text-xs text-muted-foreground">
                Votação de mapa em andamento
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
            data-testid="button-leave-pregame"
          >
            Sair
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-4 border border-card-border">
            <div className="flex items-center gap-2 mb-4">
              <Swords className="h-5 w-5 text-destructive" />
              <h2 className="text-sm font-bold text-foreground uppercase">Time A</h2>
              <StatusBadge type="attacker" />
            </div>
            <div className="space-y-2">
              {teamA.map((player) => (
                <PlayerRow key={player.id} player={player} />
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground text-center">
              Total: {teamA.reduce((sum, p) => sum + p.points, 0)} pts
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-4 border border-card-border">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/30">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-primary">
                    Votação abre em {timeLeft}s
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Vote no mapa que deseja jogar
                </p>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-3">
              {maps.map((map) => (
                <MapTile
                  key={map.name}
                  name={map.name}
                  votes={map.votes}
                  totalVotes={10}
                  isSelected={selectedMap === map.name}
                  isActive={map.isActive}
                  onClick={() => setSelectedMap(map.name)}
                  showVotes
                />
              ))}
            </div>

            <Card className="p-4 border border-card-border max-h-[300px] flex flex-col">
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wide mb-3">
                Chat Global
              </h3>
              <ScrollArea className="flex-1">
                <div className="space-y-1 pr-4">
                  <ChatMessage
                    player={{ name: "Zenon" }}
                    message="Bora jogar Bind!"
                    timestamp="14:45"
                  />
                  <ChatMessage
                    player={{ name: "Enemy1" }}
                    message="Haven é melhor"
                    timestamp="14:45"
                  />
                  <ChatMessage
                    isSystem
                    message="Votação iniciada!"
                    timestamp="14:46"
                  />
                </div>
              </ScrollArea>
            </Card>
          </div>

          <Card className="p-4 border border-card-border">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-chart-2" />
              <h2 className="text-sm font-bold text-foreground uppercase">Time B</h2>
              <StatusBadge type="defender" />
            </div>
            <div className="space-y-2">
              {teamB.map((player) => (
                <PlayerRow key={player.id} player={player} />
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground text-center">
              Total: {teamB.reduce((sum, p) => sum + p.points, 0)} pts
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
