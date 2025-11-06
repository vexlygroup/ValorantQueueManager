import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PlayerAvatarProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function PlayerAvatar({ src, alt, size = "md", className = "" }: PlayerAvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg"
  };

  const fallbackText = alt
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Avatar className={`${sizeClasses[size]} border border-card-border ${className}`} data-testid={`avatar-${alt.toLowerCase().replace(/\s/g, '-')}`}>
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback className="bg-card text-muted-foreground font-medium">
        {fallbackText}
      </AvatarFallback>
    </Avatar>
  );
}
