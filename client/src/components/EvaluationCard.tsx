import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PlayerAvatar from "./PlayerAvatar";
import { ThumbsUp, Minus, ThumbsDown } from "lucide-react";
import { useState } from "react";

interface EvaluationCardProps {
  player: {
    id: string;
    name: string;
    avatar?: string;
    points: number;
  };
  isCurrentUser?: boolean;
  onVote?: (vote: 'positive' | 'neutral' | 'negative') => void;
}

export default function EvaluationCard({
  player,
  isCurrentUser = false,
  onVote
}: EvaluationCardProps) {
  const [selected, setSelected] = useState<'positive' | 'neutral' | 'negative' | null>(null);

  const handleVote = (vote: 'positive' | 'neutral' | 'negative') => {
    setSelected(vote);
    onVote?.(vote);
  };

  return (
    <Card
      className={`p-4 border ${
        isCurrentUser
          ? 'border-border bg-muted/30 opacity-60'
          : selected
          ? 'border-primary/40 ring-2 ring-primary/20'
          : 'border-card-border'
      }`}
      data-testid={`card-evaluation-${player.id}`}
    >
      <div className="flex flex-col items-center gap-3">
        <PlayerAvatar src={player.avatar} alt={player.name} size="lg" />
        
        <div className="text-center">
          <h4 className="font-semibold text-sm text-foreground">{player.name}</h4>
          <p className="text-xs text-muted-foreground">{player.points} pts</p>
        </div>

        {isCurrentUser ? (
          <div className="text-xs text-muted-foreground text-center">
            Você não pode avaliar a si mesmo
          </div>
        ) : (
          <div className="flex gap-2 w-full">
            <Button
              variant={selected === 'positive' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleVote('positive')}
              className={`flex-1 ${selected === 'positive' ? 'bg-chart-4 hover:bg-chart-4/90 border-chart-4' : ''}`}
              data-testid={`button-vote-positive-${player.id}`}
            >
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <Button
              variant={selected === 'neutral' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleVote('neutral')}
              className={`flex-1 ${selected === 'neutral' ? 'bg-muted hover:bg-muted/90' : ''}`}
              data-testid={`button-vote-neutral-${player.id}`}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              variant={selected === 'negative' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleVote('negative')}
              className={`flex-1 ${selected === 'negative' ? 'bg-destructive hover:bg-destructive/90 border-destructive' : ''}`}
              data-testid={`button-vote-negative-${player.id}`}
            >
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
