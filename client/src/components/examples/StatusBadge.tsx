import StatusBadge from '../StatusBadge'

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3 p-8 bg-background">
      <StatusBadge type="captain" />
      <StatusBadge type="searching" />
      <StatusBadge type="full" />
      <StatusBadge type="attacker" />
      <StatusBadge type="defender" />
      <StatusBadge type="online" />
      <StatusBadge type="ready" />
    </div>
  )
}
