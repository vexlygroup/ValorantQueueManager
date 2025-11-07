import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import LobbyCard from "@/components/LobbyCard";
import { Search, MessageSquare, ChevronRight, Users } from "lucide-react";
import { useState } from "react";

export default function TeamLobby() {
  const [isPrivate, setIsPrivate] = useState(false);
  const [levelRange, setLevelRange] = useState([1, 21]);

  const teamMembers = [
    {
      id: "1",
      name: "pava",
      rank: 10,
      badges: ["VET", "TOP"],
      isCaptain: true,
    },
    { id: "2", name: "p334r", rank: 8, badges: ["PRO"] },
    { id: "3", name: "p334r", rank: 7, badges: ["ACE"] },
    { id: "4", name: "francisco", rank: 9, badges: ["MVP"] },
    { id: "5", name: "GQn~", rank: 11, badges: ["GC"] },
  ];

  const mockTeams = [
    {
      teamName: "Time Oxxxxxxxxxxiiiiiii",
      country: "br",
      captain: { id: "1", name: "Oxx", rank: 10, isCaptain: true },
      members: [
        { id: "1", name: "Oxx", rank: 10 },
        { id: "2", name: "P2", rank: 8 },
        { id: "3", name: "P3", rank: 7 },
      ],
    },
    {
      teamName: "Time Gaia",
      country: "br",
      captain: { id: "4", name: "Gaia", rank: 12, isCaptain: true },
      members: [
        { id: "4", name: "Gaia", rank: 12 },
        { id: "5", name: "P5", rank: 11 },
        { id: "6", name: "P6", rank: 10 },
        { id: "7", name: "P7", rank: 9 },
        { id: "8", name: "P8", rank: 8 },
      ],
      isFull: false,
    },
    {
      teamName: "Time GstrHenrique",
      country: "br",
      captain: { id: "9", name: "Gstr", rank: 15, isCaptain: true },
      members: [
        { id: "9", name: "Gstr", rank: 15 },
        { id: "10", name: "P10", rank: 13 },
        { id: "11", name: "P11", rank: 12 },
        { id: "12", name: "P12", rank: 11 },
        { id: "13", name: "P13", rank: 10 },
      ],
      isFull: true,
      isLocked: true,
    },
    {
      teamName: "Time M C Z A O",
      country: "br",
      captain: { id: "14", name: "MC", rank: 11, isCaptain: true },
      members: [
        { id: "14", name: "MC", rank: 11 },
        { id: "15", name: "P15", rank: 10 },
        { id: "16", name: "P16", rank: 9 },
        { id: "17", name: "P17", rank: 8 },
        { id: "18", name: "P18", rank: 7 },
      ],
      isFull: true,
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-64 border-r border-border bg-card flex flex-col">
        {/* Team Avatar */}
        <div className="p-4 border-b border-border flex flex-col items-center gap-3">
          <div className="relative">
            <div className="h-16 w-16 rounded-full border-2 border-destructive bg-card flex items-center justify-center">
              <Users className="h-8 w-8 text-destructive" />
            </div>
            <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive border-2 border-card" />
          </div>
          <div className="text-center">
            <h2 className="font-bold text-sm text-foreground">Time pava</h2>
            <p className="text-xs text-muted-foreground">Servidor da partida</p>
          </div>

          <Button
            size="sm"
            className="w-full uppercase font-bold gap-2 bg-primary"
            data-testid="button-find-match"
          >
            <Search className="h-4 w-4" />
            Encontrar
          </Button>
        </div>

        {/* Settings */}
        <ScrollArea className="flex-1 p-4" data-testid="scroll-team-settings">
          <div className="space-y-4">
            {/* Private Room Toggle */}
            <div className="flex items-center justify-between">
              <Label htmlFor="private-room" className="text-xs font-semibold">
                Sala privada?
              </Label>
              <Switch
                id="private-room"
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
                data-testid="switch-private-room"
              />
            </div>

            {/* Team Members */}
            <div className="space-y-2">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2 p-2 rounded bg-background/50 border border-border"
                >
                  <div className="h-8 w-8 rounded-full bg-card border border-card-border flex items-center justify-center">
                    <span className="text-xs font-bold text-muted-foreground">
                      {member.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {member.name}
                      </span>
                      {member.isCaptain && (
                        <Badge className="bg-primary text-primary-foreground text-[8px] px-1 py-0 h-3">
                          C
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {member.badges.map((badge, i) => (
                        <Badge
                          key={i}
                          className="h-3 text-[8px] px-1 py-0 bg-primary/20 text-primary border-primary/30"
                        >
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-semibold">
                    NORM {member.rank}
                  </span>
                </div>
              ))}
            </div>

            {/* Level Restriction */}
            <div className="space-y-2 pt-2">
              <Label
                className="text-xs font-semibold"
                data-testid="label-level-restriction"
              >
                Restrição de nível
              </Label>
              <div className="space-y-2">
                <Slider
                  min={1}
                  max={21}
                  step={1}
                  value={levelRange}
                  onValueChange={setLevelRange}
                  className="w-full"
                  data-testid="slider-level-range"
                />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Nível {levelRange[0]}</span>
                  <span>Nível {levelRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Level Notification */}
            <div className="space-y-2 pt-2">
              <Label className="text-xs font-semibold">
                Notificação por level
              </Label>
              <div className="grid grid-cols-3 gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) => (
                  <Button
                    key={level}
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    data-testid={`button-level-${level}`}
                  >
                    {level}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Chat Button */}
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-between hover-elevate"
            data-testid="button-open-chat"
          >
            <span className="text-xs font-semibold uppercase tracking-wide">
              Chat da sala
            </span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">
                Lobbies Disponíveis
              </h1>
              <p className="text-xs text-muted-foreground">
                {mockTeams.filter((t) => !t.isFull).length} times aguardando
                jogadores
              </p>
            </div>
          </div>
        </div>

        {/* Lobby Grid */}
        <ScrollArea className="flex-1">
          <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {mockTeams.map((team, index) => (
                <LobbyCard
                  key={index}
                  {...team}
                  onJoin={() => console.log("Join team:", team.teamName)}
                />
              ))}
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
