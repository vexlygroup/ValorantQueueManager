import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import EvaluationCard from "@/components/EvaluationCard";
import { Trophy, TrendingUp, TrendingDown } from "lucide-react";

export default function Evaluation() {
  //todo: remove mock functionality
  const allPlayers = [
    { id: "1", name: "Zenon", points: 1250 },
    { id: "2", name: "Player2", points: 980 },
    { id: "3", name: "Player3", points: 1100 },
    { id: "4", name: "Player4", points: 1050 },
    { id: "5", name: "Player5", points: 920 },
    { id: "6", name: "Enemy1", points: 1200 },
    { id: "7", name: "Enemy2", points: 1100 },
    { id: "8", name: "Enemy3", points: 950 },
    { id: "9", name: "Enemy4", points: 1150 },
    { id: "10", name: "Enemy5", points: 1000 }
  ];

  const currentUserId = "1";

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <Card className="p-6 border border-card-border bg-gradient-to-r from-chart-4/10 to-chart-4/5">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-chart-4 flex items-center justify-center">
              <Trophy className="h-6 w-6 text-background" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground uppercase tracking-tight">
                Vitória!
              </h1>
              <p className="text-sm text-muted-foreground">
                Partida concluída em Bind
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-chart-4">
                <TrendingUp className="h-5 w-5" />
                <span className="text-2xl font-bold">+45</span>
              </div>
              <p className="text-xs text-muted-foreground">Pontos ganhos</p>
            </div>
          </div>
        </Card>

        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-foreground uppercase tracking-tight">
              Avalie os Jogadores
            </h2>
            <p className="text-sm text-muted-foreground">
              Sua avaliação ajuda a melhorar a qualidade da comunidade
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {allPlayers.map((player) => (
              <EvaluationCard
                key={player.id}
                player={player}
                isCurrentUser={player.id === currentUserId}
                onVote={(vote) => console.log(`Vote ${vote} for ${player.name}`)}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-4">
          <Button
            size="lg"
            className="uppercase tracking-wide font-bold min-w-[300px]"
            data-testid="button-submit-evaluations"
          >
            Enviar Avaliações
          </Button>
        </div>
      </div>
    </div>
  );
}
