import GameModeCard from '../GameModeCard'
import { Users, Flame, Target } from 'lucide-react'

export default function GameModeCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 bg-background max-w-5xl mx-auto">
      <GameModeCard
        title="LOBBY"
        description="Junte os amigos que te encontrem outros jogadores para desafiar para uma partida."
        icon={Users}
        accentColor="yellow"
        onClick={() => console.log('Lobby clicked')}
      />
      <GameModeCard
        title="WARMUP"
        description="Treine sua mira de bala em batalhas 1v1, pratique jogadas de retake e 1v1."
        icon={Flame}
        accentColor="red"
        onClick={() => console.log('Warmup clicked')}
      />
      <GameModeCard
        title="GC SOLO (5x5)"
        description="Partidas competitivas para quem quer jogar sério e está sozinho."
        icon={Target}
        accentColor="blue"
        disabled
      />
    </div>
  )
}
