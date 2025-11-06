import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface GameModeCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  backgroundImage?: string;
  accentColor: "yellow" | "red" | "blue";
  disabled?: boolean;
  onClick?: () => void;
}

export default function GameModeCard({
  title,
  description,
  icon: Icon,
  backgroundImage,
  accentColor,
  disabled = false,
  onClick
}: GameModeCardProps) {
  const accentColors = {
    yellow: "border-t-[#F6B81E]",
    red: "border-t-[#F66D18]",
    blue: "border-t-chart-2"
  };

  const iconColors = {
    yellow: "text-[#F6B81E]",
    red: "text-[#F66D18]",
    blue: "text-chart-2"
  };

  return (
    <Card
      className={`relative overflow-hidden cursor-pointer border-2 border-card-border border-t-4 ${accentColors[accentColor]} hover-elevate ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      onClick={disabled ? undefined : onClick}
      data-testid={`card-gamemode-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      {/* Background Image */}
      <div className="aspect-[16/9] relative">
        {backgroundImage ? (
          <>
            <img 
              src={backgroundImage} 
              alt={title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-card via-card to-muted" />
        )}

        {/* Icon */}
        <div className="absolute top-4 left-4">
          <div className="h-10 w-10 rounded bg-card/90 border border-card-border flex items-center justify-center backdrop-blur-sm">
            <Icon className={`h-5 w-5 ${iconColors[accentColor]}`} />
          </div>
        </div>

        {disabled && (
          <div className="absolute top-4 right-4">
            <div className="px-2 py-1 rounded bg-muted/90 border border-border backdrop-blur-sm">
              <span className="text-xs font-bold text-muted-foreground uppercase">Em breve</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className={`text-base font-bold uppercase tracking-wide mb-2 ${iconColors[accentColor]}`}>
          {title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
}
