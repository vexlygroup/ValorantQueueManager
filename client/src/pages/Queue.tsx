import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TeamCard from "@/components/TeamCard";
import { Search, Plus, Users } from "lucide-react";
import { useState } from "react";

export default function Queue() {
  const [searchQuery, setSearchQuery] = useState("");

  //todo: remove mock functionality
  const mockTeams = [
    {
      teamName: "Time do Zenon",
      captain: { id: "1", name: "Zenon", points: 1250, isCaptain: true },
      members: [
        { id: "1", name: "Zenon", points: 1250 },
        { id: "2", name: "Player2", points: 980 },
        { id: "3", name: "Player3", points: 1100 }
      ],
      totalPoints: 3330,
      isSearching: false
    },
    {
      teamName: "Time do Pava",
      captain: { id: "4", name: "Pava", points: 1180, isCaptain: true },
      members: [
        { id: "4", name: "Pava", points: 1180 },
        { id: "5", name: "Player5", points: 920 },
        { id: "6", name: "Player6", points: 1050 },
        { id: "7", name: "Player7", points: 1200 }
      ],
      totalPoints: 4350,
      isSearching: true
    },
    {
      teamName: "Time do Razer",
      captain: { id: "8", name: "Razer", points: 1450, isCaptain: true },
      members: [
        { id: "8", name: "Razer", points: 1450 },
        { id: "9", name: "Player9", points: 1100 }
      ],
      totalPoints: 2550,
      isSearching: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <Users className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground uppercase tracking-tight">
                  Fila de Times
                </h1>
                <p className="text-xs text-muted-foreground">
                  {mockTeams.length} times disponíveis
                </p>
              </div>
            </div>

            <Button
              size="lg"
              className="uppercase tracking-wide font-bold gap-2"
              data-testid="button-create-team"
            >
              <Plus className="h-5 w-5" />
              Criar Time
            </Button>
          </div>

          <div className="mt-4 flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[250px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar time ou capitão..."
                className="pl-9 bg-background border-border"
                data-testid="input-search-teams"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {mockTeams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Nenhum time disponível
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Crie o seu time e comece a busca por partidas
            </p>
            <Button size="lg" className="uppercase tracking-wide font-bold">
              <Plus className="h-5 w-5 mr-2" />
              Criar Primeiro Time
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockTeams.map((team, index) => (
              <TeamCard
                key={index}
                {...team}
                onView={() => console.log('View team:', team.teamName)}
                onJoin={() => console.log('Join team:', team.teamName)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
