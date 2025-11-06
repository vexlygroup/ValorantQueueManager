import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

interface Player {
  id: string;
  name: string;
  avatar?: string;
  rank?: number;
  isCaptain?: boolean;
}

interface LobbyCardProps {
  teamName: string;
  country?: string;
  captain: Player;
  members: Player[];
  maxSlots?: number;
  isFull?: boolean;
  isLocked?: boolean;
  onJoin?: () => void;
}

export default function LobbyCard({
  teamName,
  country = "br",
  captain,
  members,
  maxSlots = 5,
  isFull = false,
  isLocked = false,
  onJoin
}: LobbyCardProps) {
  const allSlots = Array.from({ length: maxSlots });
  
  return (
    <Card 
      className="p-4 bg-card border-2 border-card-border hover-elevate relative overflow-hidden"
      data-testid={`card-lobby-${teamName.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="flex flex-col items-center gap-3">
        {/* Country Flag */}
        <div className="absolute top-3 left-3">
          <div className="w-8 h-6 rounded overflow-hidden border border-border bg-card flex items-center justify-center">
            <span className="text-[10px] font-bold text-muted-foreground uppercase">{country}</span>
          </div>
        </div>

        {/* Captain Avatar */}
        <div className="relative mt-2">
          <div className="h-16 w-16 rounded-full border-2 border-primary overflow-hidden bg-card flex items-center justify-center">
            {captain.avatar ? (
              <img src={captain.avatar} alt={captain.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center">
                <span className="text-xl font-bold text-foreground">
                  {captain.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          {/* Captain badge on avatar */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
            <Badge className="bg-primary text-primary-foreground text-[9px] px-1.5 py-0 h-4 uppercase font-bold border-0">
              C
            </Badge>
          </div>
        </div>

        {/* Team Name */}
        <h3 className="font-bold text-sm text-foreground text-center px-2">
          {teamName}
        </h3>

        {/* Player Slots */}
        <div className="flex items-center justify-center gap-1.5 w-full px-2">
          {allSlots.map((_, index) => {
            const player = members[index];
            return (
              <div key={index} className="flex flex-col items-center gap-1">
                {/* Player Circle */}
                <div 
                  className={`h-9 w-9 rounded-full border-2 flex items-center justify-center ${
                    player 
                      ? 'border-chart-2 bg-card' 
                      : 'border-dashed border-border bg-background/50'
                  }`}
                >
                  {player ? (
                    player.avatar ? (
                      <img src={player.avatar} alt={player.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <span className="text-xs font-semibold text-muted-foreground">
                        {player.name.charAt(0).toUpperCase()}
                      </span>
                    )
                  ) : (
                    <span className="text-xs text-muted-foreground">?</span>
                  )}
                </div>
                
                {/* Rank Badge */}
                <div className={`h-4 w-4 rounded-sm flex items-center justify-center text-[8px] font-bold ${
                  player 
                    ? 'bg-muted text-muted-foreground' 
                    : 'bg-background/30'
                }`}>
                  {player && (player.rank || index + 1)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lock Icon (if locked) */}
        {isLocked && (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Lock className="h-3 w-3" />
            <span className="text-[10px] uppercase tracking-wide">Privado</span>
          </div>
        )}

        {/* Join Button */}
        <Button
          className={`w-full uppercase tracking-wide font-bold text-xs h-9 ${
            isFull 
              ? 'bg-muted hover:bg-muted text-muted-foreground cursor-not-allowed' 
              : 'bg-primary hover:bg-primary/90'
          }`}
          onClick={onJoin}
          disabled={isFull}
          data-testid={`button-join-${teamName.toLowerCase().replace(/\s/g, '-')}`}
        >
          {isFull ? (
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3" />
              Lotado
            </span>
          ) : (
            'Entrar'
          )}
        </Button>
      </div>
    </Card>
  );
}
