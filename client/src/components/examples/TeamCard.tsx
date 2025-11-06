import TeamCard from '../TeamCard'

export default function TeamCardExample() {
  const mockTeam = {
    teamName: "Time do Zenon",
    captain: { id: "1", name: "Zenon", points: 1250, isCaptain: true },
    members: [
      { id: "1", name: "Zenon", points: 1250 },
      { id: "2", name: "Player2", points: 980 },
      { id: "3", name: "Player3", points: 1100 }
    ],
    totalPoints: 3330
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8 bg-background max-w-4xl">
      <TeamCard
        {...mockTeam}
        onView={() => console.log('View team')}
        onJoin={() => console.log('Join team')}
      />
      <TeamCard
        {...mockTeam}
        isSearching
        onView={() => console.log('View team')}
        onJoin={() => console.log('Join team')}
      />
    </div>
  )
}
