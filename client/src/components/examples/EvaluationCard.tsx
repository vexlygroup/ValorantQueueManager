import EvaluationCard from '../EvaluationCard'

export default function EvaluationCardExample() {
  const players = [
    { id: "1", name: "Zenon", points: 1250 },
    { id: "2", name: "Player2", points: 980 },
    { id: "3", name: "Current", points: 1100 }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-8 bg-background max-w-2xl">
      {players.map((player, index) => (
        <EvaluationCard
          key={player.id}
          player={player}
          isCurrentUser={index === 2}
          onVote={(vote) => console.log(`Vote ${vote} for ${player.name}`)}
        />
      ))}
    </div>
  )
}
