import PlayerAvatar from "./PlayerAvatar";

interface ChatMessageProps {
  player?: {
    name: string;
    avatar?: string;
  };
  message: string;
  isSystem?: boolean;
  timestamp?: string;
}

export default function ChatMessage({
  player,
  message,
  isSystem = false,
  timestamp
}: ChatMessageProps) {
  if (isSystem) {
    return (
      <div className="flex items-start gap-2 py-2" data-testid="message-system">
        <div className="flex-1 bg-chart-2/10 border border-chart-2/30 rounded-lg px-3 py-2">
          <p className="text-xs text-chart-2 font-medium">{message}</p>
          {timestamp && (
            <span className="text-[10px] text-chart-2/60 mt-1 block">{timestamp}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2 py-2" data-testid={`message-${player?.name.toLowerCase().replace(/\s/g, '-')}`}>
      <PlayerAvatar src={player?.avatar} alt={player?.name || 'Player'} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-xs font-semibold text-foreground">{player?.name}</span>
          {timestamp && (
            <span className="text-[10px] text-muted-foreground">{timestamp}</span>
          )}
        </div>
        <p className="text-sm text-foreground mt-0.5 break-words">{message}</p>
      </div>
    </div>
  );
}
