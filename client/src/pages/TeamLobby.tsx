import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import PlayerRow from "@/components/PlayerRow";
import ChatMessage from "@/components/ChatMessage";
import StatusBadge from "@/components/StatusBadge";
import { Copy, Send, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function TeamLobby() {
  const [message, setMessage] = useState("");

  //todo: remove mock functionality
  const teamMembers = [
    { id: "1", name: "Zenon", points: 1250, isCaptain: true },
    { id: "2", name: "Player2", points: 980 },
    { id: "3", name: "Player3", points: 1100 },
  ];

  const totalPoints = teamMembers.reduce((sum, p) => sum + p.points, 0);
  const isFull = teamMembers.length >= 5;

  const chatMessages = [
    { player: { name: "Zenon" }, message: "Fala galera!", timestamp: "14:30" },
    { player: { name: "Player2" }, message: "E ai, bora jogar?", timestamp: "14:31" },
    { isSystem: true, message: "Player3 entrou no time", timestamp: "14:32" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card p-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-foreground">Time do Zenon</h1>
              <StatusBadge type="captain" />
            </div>
            <p className="text-xs text-muted-foreground">{totalPoints} Team Points</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Card className="p-4 border border-card-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">
                  Membros ({teamMembers.length}/5)
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  data-testid="button-copy-link"
                >
                  <Copy className="h-3 w-3" />
                  Copiar Link
                </Button>
              </div>

              <div className="space-y-2">
                {teamMembers.map((member) => (
                  <PlayerRow
                    key={member.id}
                    player={member}
                    canRemove={!member.isCaptain}
                    onRemove={() => console.log('Remove', member.name)}
                  />
                ))}
                {Array.from({ length: 5 - teamMembers.length }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="p-3 rounded-lg border-2 border-dashed border-border flex items-center justify-center text-muted-foreground text-sm"
                  >
                    Aguardando jogador...
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button
                  size="lg"
                  className="w-full uppercase tracking-wide font-bold"
                  disabled={!isFull}
                  data-testid="button-start-search"
                >
                  {isFull ? 'Iniciar Busca' : `Aguardando ${5 - teamMembers.length} jogadores`}
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-4 border border-card-border flex flex-col h-[600px]">
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
                <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">
                  Chat do Time
                </h2>
                <p className="text-xs text-chart-3">
                  Histórico será apagado ao avançar
                </p>
              </div>

              <ScrollArea className="flex-1 pr-4">
                <div className="space-y-1">
                  {chatMessages.map((msg, i) => (
                    <ChatMessage key={i} {...msg} />
                  ))}
                </div>
              </ScrollArea>

              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="bg-background border-border"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && message.trim()) {
                        console.log('Send message:', message);
                        setMessage("");
                      }
                    }}
                    data-testid="input-chat-message"
                  />
                  <Button
                    size="icon"
                    onClick={() => {
                      console.log('Send message:', message);
                      setMessage("");
                    }}
                    disabled={!message.trim()}
                    data-testid="button-send-message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
