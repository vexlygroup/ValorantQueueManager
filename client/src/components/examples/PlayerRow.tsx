import PlayerRow from '../PlayerRow'

export default function PlayerRowExample() {
  const players = [
    { id: "1", name: "Zenon", points: 1250, isCaptain: true, isConnected: true },
    { id: "2", name: "Player2", points: 980, isConnected: false },
    { id: "3", name: "Long Player Name", points: 1100, isConnected: true }
  ];

  return (
    <div className="flex flex-col gap-2 p-8 bg-background max-w-md">
      {players.map((player) => (
        <PlayerRow
          key={player.id}
          player={player}
          canRemove={!player.isCaptain}
          onRemove={() => console.log(`Remove ${player.name}`)}
          showConnection
        />
      ))}
    </div>
  )
}
