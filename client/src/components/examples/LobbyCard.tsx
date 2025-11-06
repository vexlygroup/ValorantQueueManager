import LobbyCard from '../LobbyCard'

export default function LobbyCardExample() {
  const mockTeams = [
    {
      teamName: "Time não vai descer pra ec",
      country: "br",
      captain: { id: "1", name: "Captain1", rank: 10, isCaptain: true },
      members: [
        { id: "1", name: "Captain1", rank: 10, isCaptain: true },
        { id: "2", name: "Player2", rank: 8 },
        { id: "3", name: "Player3", rank: 7 },
        { id: "4", name: "Player4", rank: 9 }
      ]
    },
    {
      teamName: "Time Ch3bimbó",
      country: "br",
      captain: { id: "5", name: "Che", rank: 12, isCaptain: true },
      members: [
        { id: "5", name: "Che", rank: 12, isCaptain: true },
        { id: "6", name: "Player6", rank: 11 },
        { id: "7", name: "Player7", rank: 10 },
        { id: "8", name: "Player8", rank: 9 },
        { id: "9", name: "Player9", rank: 8 }
      ],
      isFull: false,
      isLocked: true
    },
    {
      teamName: "Time wsiLIZErA",
      country: "br",
      captain: { id: "10", name: "Liz", rank: 15, isCaptain: true },
      members: [
        { id: "10", name: "Liz", rank: 15, isCaptain: true },
        { id: "11", name: "Player11", rank: 13 },
        { id: "12", name: "Player12", rank: 12 },
        { id: "13", name: "Player13", rank: 11 },
        { id: "14", name: "Player14", rank: 10 }
      ],
      isFull: true
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-background">
      {mockTeams.map((team, index) => (
        <LobbyCard
          key={index}
          {...team}
          onJoin={() => console.log('Join:', team.teamName)}
        />
      ))}
    </div>
  )
}
