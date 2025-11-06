import ChatMessage from '../ChatMessage'

export default function ChatMessageExample() {
  return (
    <div className="flex flex-col gap-2 p-8 bg-card max-w-md border border-card-border rounded-lg">
      <ChatMessage
        player={{ name: "Zenon" }}
        message="Alguém tem mic?"
        timestamp="14:32"
      />
      <ChatMessage
        player={{ name: "Player2" }}
        message="Sim, to com mic"
        timestamp="14:33"
      />
      <ChatMessage
        isSystem
        message="Time está completo! Iniciando busca de partida..."
        timestamp="14:34"
      />
    </div>
  )
}
