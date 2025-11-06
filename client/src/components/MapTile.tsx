import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface MapTileProps {
  name: string;
  image?: string;
  votes?: number;
  totalVotes?: number;
  isSelected?: boolean;
  isActive?: boolean;
  onClick?: () => void;
  showVotes?: boolean;
}

export default function MapTile({
  name,
  image,
  votes = 0,
  totalVotes = 10,
  isSelected = false,
  isActive = true,
  onClick,
  showVotes = false
}: MapTileProps) {
  const votePercentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;

  return (
    <Card
      className={`relative overflow-hidden cursor-pointer transition-all border-2 ${
        isSelected
          ? 'border-primary ring-2 ring-primary/30'
          : isActive
          ? 'border-card-border hover-elevate'
          : 'border-border opacity-50 cursor-not-allowed'
      }`}
      onClick={isActive ? onClick : undefined}
      data-testid={`tile-map-${name.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="aspect-[16/10] bg-card relative">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-card to-muted">
            <span className="text-4xl font-bold text-muted-foreground opacity-20">
              {name[0]}
            </span>
          </div>
        )}
        
        {isSelected && (
          <div className="absolute top-2 right-2 h-6 w-6 rounded-full bg-primary flex items-center justify-center">
            <Check className="h-4 w-4 text-primary-foreground" />
          </div>
        )}

        {!isActive && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
              Inativo
            </span>
          </div>
        )}
      </div>

      <div className="p-3">
        <h4 className="font-semibold text-sm text-foreground uppercase tracking-wide">
          {name}
        </h4>
        
        {showVotes && (
          <div className="mt-2 space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Votos</span>
              <span className="font-medium text-chart-2">{votes}</span>
            </div>
            <Progress value={votePercentage} className="h-1" />
          </div>
        )}
      </div>
    </Card>
  );
}
