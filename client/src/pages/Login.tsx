import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import heroImage from '@assets/generated_images/Hero_valorant_agent_illustration_b375ad18.png';

export default function Login() {
  const handleDiscordLogin = () => {
    console.log('Discord login clicked');
  };

  const handleGuestLogin = () => {
    console.log('Guest login clicked');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div className="relative hidden md:block">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent z-10" />
          <img
            src={heroImage}
            alt="Valorant Agent"
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
          />
        </div>

        <Card className="p-8 border border-card-border shadow-xl">
          <div className="flex flex-col gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold text-foreground uppercase tracking-tight">
                  Valorant Queue
                </h1>
              </div>
              <h2 className="text-xl font-medium text-foreground mb-2">
                Jogue customs ranqueadas sem dor de cabeça
              </h2>
              <p className="text-sm text-muted-foreground">
                Encontre jogadores, forme times e participe de partidas organizadas com sistema de ranking interno.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                onClick={handleDiscordLogin}
                className="w-full uppercase tracking-wide font-bold gap-2"
                data-testid="button-discord-login"
              >
                <SiDiscord className="h-5 w-5" />
                Entrar com Discord
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleGuestLogin}
                className="w-full uppercase tracking-wide font-medium"
                data-testid="button-guest-login"
              >
                Entrar como convidado
              </Button>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground text-center">
                Sem integração com Riot Games. Usamos sua Riot Tag apenas para validar estatísticas via HenrikDev API.
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="text-chart-2 hover:text-chart-2/80"
              data-testid="link-ranking"
            >
              Ver Ranking →
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
