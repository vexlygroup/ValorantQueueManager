import MapTile from '../MapTile'
import { useState } from 'react'

export default function MapTileExample() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-background">
      <MapTile
        name="Bind"
        votes={3}
        totalVotes={10}
        isSelected={selected === 'bind'}
        onClick={() => setSelected('bind')}
        showVotes
      />
      <MapTile
        name="Haven"
        votes={5}
        totalVotes={10}
        isSelected={selected === 'haven'}
        onClick={() => setSelected('haven')}
        showVotes
      />
      <MapTile
        name="Ascent"
        votes={2}
        totalVotes={10}
        isSelected={selected === 'ascent'}
        onClick={() => setSelected('ascent')}
        showVotes
      />
      <MapTile
        name="Breeze"
        isActive={false}
      />
    </div>
  )
}
