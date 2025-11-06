import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

export default function ProfileSetup() {
  const [displayName, setDisplayName] = useState("");
  const [riotId, setRiotId] = useState("");
  const [showDiscord, setShowDiscord] = useState(false);

  const handleSubmit = () => {
    console.log('Profile setup:', { displayName, riotId, showDiscord });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border border-card-border">
        <div className="flex flex-col gap-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground uppercase tracking-tight mb-2">
              Configure seu Perfil
            </h2>
            <p className="text-sm text-muted-foreground">
              Complete as informações para começar a jogar
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName" className="text-xs uppercase tracking-wide">
                Nick de Exibição
              </Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Seu nome no jogo"
                className="bg-card border-border"
                data-testid="input-display-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="riotId" className="text-xs uppercase tracking-wide">
                Riot ID (nick#TAG)
              </Label>
              <Input
                id="riotId"
                value={riotId}
                onChange={(e) => setRiotId(e.target.value)}
                placeholder="PlayerName#BR1"
                className="bg-card border-border font-mono"
                data-testid="input-riot-id"
              />
              <p className="text-xs text-muted-foreground">
                Usaremos para validar suas partidas via HenrikDev API
              </p>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <div className="space-y-0.5">
                <Label htmlFor="showDiscord" className="text-sm font-medium">
                  Exibir Discord no perfil
                </Label>
                <p className="text-xs text-muted-foreground">
                  Outros jogadores poderão ver seu Discord
                </p>
              </div>
              <Switch
                id="showDiscord"
                checked={showDiscord}
                onCheckedChange={setShowDiscord}
                data-testid="switch-show-discord"
              />
            </div>
          </div>

          <Button
            size="lg"
            onClick={handleSubmit}
            className="w-full uppercase tracking-wide font-bold"
            data-testid="button-save-profile"
          >
            Salvar e Continuar
          </Button>
        </div>
      </Card>
    </div>
  );
}
