import PlayerAvatar from '../PlayerAvatar'

export default function PlayerAvatarExample() {
  return (
    <div className="flex gap-4 items-center p-8 bg-background">
      <PlayerAvatar alt="Zenon" size="sm" />
      <PlayerAvatar alt="Player Two" size="md" />
      <PlayerAvatar alt="Long Name" size="lg" />
      <PlayerAvatar alt="Test User" size="xl" />
    </div>
  )
}
