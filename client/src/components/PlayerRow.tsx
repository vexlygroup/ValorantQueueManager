import PlayerAvatar from "./PlayerAvatar";
import StatusBadge from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface PlayerRowProps {
  player: {
    id: string;
    name: string;
    avatar?: string;
    points: number;
    isCaptain?: boolean;
    isConnected?: boolean;
  };
  canRemove?: boolean;
  onRemove?: () => void;
  showConnection?: boolean;
}

export default function PlayerRow({
  player,
  canRemove = false,
  onRemove,
  showConnection = false
}: PlayerRowProps) {
  return (
    <div 
      className="flex items-center justify-between p-3 rounded-lg border border-border hover-elevate"
      data-testid={`row-player-${player.id}`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <PlayerAvatar src={player.avatar} alt={player.name} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground truncate">
              {player.name}
            </span>
            {player.isCaptain && <StatusBadge type="captain" />}
          </div>
          <span className="text-xs text-muted-foreground">
            {player.points} pts
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {showConnection && (
          <div className="flex items-center gap-1">
            {player.isConnected ? (
              <>
                <div className="h-2 w-2 rounded-full bg-chart-4" />
                <span className="text-xs text-chart-4 font-medium">Conectado</span>
              </>
            ) : (
              <>
                <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" />
                <span className="text-xs text-muted-foreground">Aguardando...</span>
              </>
            )}
          </div>
        )}

        {canRemove && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="h-8 w-8 text-destructive hover:bg-destructive/10"
            data-testid={`button-remove-${player.id}`}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
