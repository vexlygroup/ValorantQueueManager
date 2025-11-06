import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LobbyCard from "@/components/LobbyCard";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { useState } from "react";

export default function Queue() {
  const [searchQuery, setSearchQuery] = useState("");
  const [skillLevel, setSkillLevel] = useState("all");

  const mockTeams = [
    {
      teamName: "Time Oxxxxxxxxxxiiiiiii",
      country: "br",
      captain: { id: "1", name: "Oxx", rank: 10, isCaptain: true },
      members: [
        { id: "1", name: "Oxx", rank: 10, isCaptain: true },
        { id: "2", name: "Player2", rank: 8 },
        { id: "3", name: "Player3", rank: 7 },
      ]
    },
    {
      teamName: "Time Ch3bimbó",
      country: "br",
      captain: { id: "4", name: "Che", rank: 12, isCaptain: true },
      members: [
        { id: "4", name: "Che", rank: 12, isCaptain: true },
        { id: "5", name: "Player5", rank: 11 },
        { id: "6", name: "Player6", rank: 10 },
        { id: "7", name: "Player7", rank: 9 },
        { id: "8", name: "Player8", rank: 8 }
      ],
      isFull: false,
      isLocked: true
    },
    {
      teamName: "Time wsiLIZErA",
      country: "br",
      captain: { id: "9", name: "Liz", rank: 15, isCaptain: true },
      members: [
        { id: "9", name: "Liz", rank: 15, isCaptain: true },
        { id: "10", name: "P10", rank: 13 },
        { id: "11", name: "P11", rank: 12 }
      ]
    },
    {
      teamName: "Time M C Z A O",
      country: "br",
      captain: { id: "12", name: "MC", rank: 11, isCaptain: true },
      members: [
        { id: "12", name: "MC", rank: 11, isCaptain: true },
        { id: "13", name: "P13", rank: 10 },
        { id: "14", name: "P14", rank: 9 },
        { id: "15", name: "P15", rank: 8 },
        { id: "16", name: "P16", rank: 7 }
      ],
      isFull: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <h1 className="text-sm font-semibold text-foreground">
                Disponíveis: <span className="text-primary font-bold">{mockTeams.filter(t => !t.isFull).length}</span>
              </h1>
              <span className="text-xs text-muted-foreground">
                Lives: <span className="font-semibold text-foreground">812</span>
              </span>
              <span className="text-xs text-muted-foreground">
                Valorant: <span className="font-semibold text-foreground">13</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/30 text-xs" data-testid="badge-challenge-xp">
                DESAFIO XP
              </Badge>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs" data-testid="badge-freeze-xp">
                FREEZE XP
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-border bg-background/95 sticky top-[52px] z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Skill Level Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                SKILL LEVEL
              </span>
              <Tabs value={skillLevel} onValueChange={setSkillLevel} className="h-8">
                <TabsList className="h-8 bg-card border border-border">
                  <TabsTrigger value="all" className="text-xs h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-skill-all">
                    Todos
                  </TabsTrigger>
                  <TabsTrigger value="solos" className="text-xs h-7" data-testid="tab-skill-solos">
                    Solos
                  </TabsTrigger>
                  <TabsTrigger value="team" className="text-xs h-7" data-testid="tab-skill-team">
                    Jogadores
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex items-center gap-1">
                <div className="h-5 w-5 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-primary">1</span>
                </div>
                <span className="text-xs text-muted-foreground">-</span>
                <div className="h-5 w-5 rounded bg-chart-2/20 border border-chart-2/40 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-chart-2">21</span>
                </div>
              </div>
            </div>

            <div className="flex-1" />

            {/* Filters Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 h-8 text-xs"
              data-testid="button-filters"
            >
              <SlidersHorizontal className="h-3 w-3" />
              FILTROS (0)
            </Button>

            {/* Search and Create */}
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 bg-chart-2/10 border-chart-2/30 text-chart-2 hover:bg-chart-2/20 h-8 text-xs uppercase font-bold"
                data-testid="button-quick-match"
              >
                JOGAR SOLO
              </Button>
              <Button 
                variant="default" 
                size="sm" 
                className="gap-2 h-8 text-xs uppercase font-bold"
                data-testid="button-create-lobby"
              >
                <Plus className="h-4 w-4" />
                CRIAR LOBBY
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Lobby Grid */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {mockTeams.map((team, index) => (
            <LobbyCard
              key={index}
              {...team}
              onJoin={() => console.log('Join team:', team.teamName)}
            />
          ))}
        </div>

        {mockTeams.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-muted-foreground text-sm mb-4">
              Nenhum lobby encontrado
            </p>
            <Button size="lg" className="uppercase tracking-wide font-bold">
              <Plus className="h-5 w-5 mr-2" />
              Criar Primeiro Lobby
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
