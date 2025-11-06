import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  type: "captain" | "searching" | "full" | "attacker" | "defender" | "online" | "ready";
  className?: string;
}

export default function StatusBadge({ type, className = "" }: StatusBadgeProps) {
  const configs = {
    captain: {
      text: "CAPITÃO",
      className: "bg-primary/20 text-primary border-primary/40 font-bold uppercase tracking-wide"
    },
    searching: {
      text: "EM BUSCA",
      className: "bg-chart-2/20 text-chart-2 border-chart-2/40 font-bold uppercase tracking-wide animate-pulse"
    },
    full: {
      text: "COMPLETO 5/5",
      className: "bg-muted text-muted-foreground border-border font-bold uppercase tracking-wide"
    },
    attacker: {
      text: "ATACANTE",
      className: "bg-destructive/20 text-destructive border-destructive/40 font-bold uppercase tracking-wide"
    },
    defender: {
      text: "DEFENSOR",
      className: "bg-chart-2/20 text-chart-2 border-chart-2/40 font-bold uppercase tracking-wide"
    },
    online: {
      text: "ONLINE",
      className: "bg-chart-4/20 text-chart-4 border-chart-4/40 font-medium uppercase tracking-wide"
    },
    ready: {
      text: "PRONTO",
      className: "bg-chart-4/20 text-chart-4 border-chart-4/40 font-bold uppercase tracking-wide"
    }
  };

  const config = configs[type];

  return (
    <Badge 
      variant="outline" 
      className={`px-2 py-0.5 text-[10px] ${config.className} ${className}`}
      data-testid={`badge-${type}`}
    >
      {config.text}
    </Badge>
  );
}
