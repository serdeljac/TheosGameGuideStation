import type { CSSProperties } from 'react'
import { enemyName, fillNames, findEnemy, type Area, type Battle } from '../data'
import MapBox from './MapBox'

type Props = {
    room: Area
    battle: Battle
    onClose: () => void
}

// The box with the enemies in a room, next to that room on the map
export default function EnemyPopup({ room, battle, onClose }: Props) {
    const { left, top, right, bottom } = room.box
    // The box opens on the side with the most space: right of a room on the left half of the map, and the other way around
    const isLeft = (left + right) / 2 < 4096 / 2

    // The place of the room as a percentage of the map, so the box is right at every screen size
    const position = {
        '--side': `${(isLeft ? right / 4096 : 1 - left / 4096) * 100}%`,
        '--middle': `${((top + bottom) / 2 / 3554) * 100}%`,
        '--below': `${(bottom / 3554) * 100}%`,
    } as CSSProperties

    // Adds up one number for the whole battle: the number of each enemy times how many there are
    const addUp = (stat: 'bp' | 'exp' | 'mp') => battle.enemies.reduce((sum, spawn) => sum + (findEnemy(spawn)?.[stat] ?? 0) * spawn.qty, 0)

    const totals = [
        { label: 'Total EXP', value: addUp('exp') },
        { label: 'Min BP', value: addUp('bp') },
        { label: 'Total MP', value: addUp('mp') },
    ]

    return (
        <MapBox
            // Temporary: the spawn_id from the spreadsheet. To remove it, change this back to title={room.name}
            title={`${room.name} (${battle.id})`}
            isCentered
            style={position}
            // Phones: under the room. Larger screens: beside it, and never taller than the map
            className={`top-(--below) bg-neutral-900 ring-red-700 sm:top-(--middle) sm:max-h-full sm:-translate-y-(--middle) sm:overflow-y-auto [scrollbar-color:var(--color-red-700)_transparent] [scrollbar-width:thin] ${
                isLeft ? 'left-[clamp(0.5rem,var(--side)+0.5rem,100%-18.5rem)]' : 'right-[clamp(0.5rem,var(--side)+0.5rem,100%-18.5rem)]'
            }`}
            onClose={onClose}
        >
            {/* How to make the battle start, when there is something to know about it */}
            {battle.notes && <p className="mt-1 text-center text-xs text-soft">{fillNames(battle.notes)}</p>}

            <ul className="mt-4 space-y-4 font-semibold">
                {battle.enemies.map((spawn) => {
                    const enemy = findEnemy(spawn)
                    if (!enemy) return null

                    return (
                        <li key={spawn.name} className="flex items-center justify-between gap-3">
                            <div>
                                {enemyName(spawn)}
                                {enemy.vulnerable && <p className="text-xs font-normal text-soft">Vulnerable: {enemy.vulnerable}</p>}
                            </div>
                            <p className="min-w-16 shrink-0 rounded-md border-2 border-green-700 bg-black px-2 py-0.5 text-center">HP {enemy.hp.toLocaleString('en-US')}</p>
                        </li>
                    )
                })}
            </ul>

            {/* -mx-4: the red line runs from side to side, past the padding of the box */}
            <dl className="-mx-4 mt-4 grid grid-cols-3 border-t border-red-700 px-2 pt-3 text-center font-semibold">
                {totals.map(({ label, value }) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd className="mt-2">{value.toLocaleString('en-US')}</dd>
                    </div>
                ))}
            </dl>
        </MapBox>
    )
}
