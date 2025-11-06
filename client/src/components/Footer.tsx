import { SiDiscord, SiFacebook, SiX, SiTwitch, SiYoutube, SiInstagram } from "react-icons/si";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Section - Payment Methods & Language */}
        <div className="py-6 flex items-center justify-between flex-wrap gap-4 border-b border-border">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="h-6 px-2 bg-muted rounded flex items-center justify-center text-[10px] font-semibold text-muted-foreground">VISA</div>
            <div className="h-6 px-2 bg-muted rounded flex items-center justify-center text-[10px] font-semibold text-muted-foreground">MC</div>
            <div className="h-6 px-2 bg-muted rounded flex items-center justify-center text-[10px] font-semibold text-muted-foreground">PIX</div>
            <div className="h-6 px-2 bg-muted rounded flex items-center justify-center text-[10px] font-semibold text-muted-foreground">PAYPAL</div>
            <div className="h-6 px-2 bg-muted rounded flex items-center justify-center text-[10px] font-semibold text-muted-foreground">BOLETO</div>
          </div>

          <Select defaultValue="pt">
            <SelectTrigger className="w-[160px] h-8 text-xs bg-background border-border" data-testid="select-language">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pt" data-testid="option-language-pt">
                <div className="flex items-center gap-2">
                  <Badge className="h-4 w-6 px-0 justify-center text-[8px] bg-chart-4">BR</Badge>
                  <span>Português</span>
                </div>
              </SelectItem>
              <SelectItem value="en" data-testid="option-language-en">
                <div className="flex items-center gap-2">
                  <Badge className="h-4 w-6 px-0 justify-center text-[8px] bg-primary">US</Badge>
                  <span>English</span>
                </div>
              </SelectItem>
              <SelectItem value="es" data-testid="option-language-es">
                <div className="flex items-center gap-2">
                  <Badge className="h-4 w-6 px-0 justify-center text-[8px] bg-destructive">ES</Badge>
                  <span>Español</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-4">
            <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-discord">
              <SiDiscord className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-facebook">
              <SiFacebook className="h-5 w-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-x">
              <SiX className="h-5 w-5" />
            </a>
            <a href="https://twitch.tv" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-twitch">
              <SiTwitch className="h-5 w-5" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-youtube">
              <SiYoutube className="h-5 w-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-social-instagram">
              <SiInstagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-4">
              CONTATO
            </h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Equipe: Gamers Club e HQA</p>
              <p>E-mail: contato@gamersclub.com.br</p>
              <p>Telefone: +55 (11) 3198-4637</p>
            </div>
          </div>

          {/* VALORANT QUEUE */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-4">
              VALORANT QUEUE
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Ranking
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Campeonatos
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Notícias
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Times
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Parceiros e Serviços
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Trabalhe conosco
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  x.com
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-4">
              SUPORTE
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Central de ajuda
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Mande-nos uma mensagem
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-4">
              COMUNIDADE
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Streamers ao vivo
                </a>
              </li>
            </ul>

            <div className="mt-6 space-y-2 text-xs">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                Termos de uso
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                Regras da Gamersclub
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-4 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © VALORANT QUEUE • 2025 Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
