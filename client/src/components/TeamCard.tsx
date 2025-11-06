import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PlayerAvatar from "./PlayerAvatar";
import StatusBadge from "./StatusBadge";
import { Users } from "lucide-react";

interface Player {
  id: string;
  name: string;
  avatar?: string;
  points: number;
  isCaptain?: boolean;
}

interface TeamCardProps {
  teamName: string;
  captain: Player;
  members: Player[];
  totalPoints: number;
  maxSlots?: number;
  isSearching?: boolean;
  onView?: () => void;
  onJoin?: () => void;
}

export default function TeamCard({
  teamName,
  captain,
  members,
  totalPoints,
  maxSlots = 5,
  isSearching = false,
  onView,
  onJoin
}: TeamCardProps) {
  const isFull = members.length >= maxSlots;
  const emptySlots = maxSlots - members.length;

  return (
    <Card 
      className={`p-4 border border-card-border hover-elevate ${isSearching ? 'ring-2 ring-primary/30' : ''}`}
      data-testid={`card-team-${teamName.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <PlayerAvatar src={captain.avatar} alt={captain.name} size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-sm text-foreground">{teamName}</h3>
                <StatusBadge type="captain" />
              </div>
              <p className="text-xs text-muted-foreground">{captain.points} pts</p>
            </div>
          </div>
          {isSearching && <StatusBadge type="searching" />}
        </div>

        <div className="flex items-center gap-2">
          {members.map((member) => (
            <PlayerAvatar
              key={member.id}
              src={member.avatar}
              alt={member.name}
              size="sm"
            />
          ))}
          {Array.from({ length: emptySlots }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="h-8 w-8 rounded-full border-2 border-dashed border-border flex items-center justify-center"
            >
              <span className="text-muted-foreground text-xs">+</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            <span className="font-medium text-foreground">{totalPoints}</span>
            <span>Team Pts</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onView}
              className="text-xs uppercase tracking-wide"
              data-testid={`button-view-team-${teamName.toLowerCase().replace(/\s/g, '-')}`}
            >
              Ver
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onJoin}
              disabled={isFull}
              className="text-xs uppercase tracking-wide"
              data-testid={`button-join-team-${teamName.toLowerCase().replace(/\s/g, '-')}`}
            >
              {isFull ? 'Lotado' : 'Entrar'}
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <span className={`text-xs font-medium ${isFull ? 'text-muted-foreground' : 'text-chart-2'}`}>
            {members.length}/{maxSlots}
          </span>
        </div>
      </div>
    </Card>
  );
}
