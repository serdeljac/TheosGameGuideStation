import { enemyName, fillNames, findEnemy, type Area, type Battle } from '../data'
import InfoBox from './InfoBox'

type Props = {
    room: Area
    battle: Battle
    onClose: () => void
}

export default function EnemyInfo({ room, battle, onClose }: Props) {
    const addUp = (stat: 'bp' | 'exp' | 'mp') => battle.enemies.reduce((sum, spawn) => sum + (findEnemy(spawn)?.[stat] ?? 0) * spawn.qty, 0)

    const totals = [
        { label: 'Total EXP', value: addUp('exp') },
        { label: 'Min BP', value: addUp('bp') },
        { label: 'Total MP', value: addUp('mp') },
    ]

    return (
        <InfoBox
            title={`${room.name} (${room.id}, ${battle.id})`}
            isCentered
            className="bg-neutral-900 ring-red-700"
            onClose={onClose}
        >
            {battle.notes && <p className="mt-1 text-center text-xs text-soft">{fillNames(battle.notes)}</p>}

            <ul className="mt-4 space-y-4 font-semibold">
                {battle.enemies.map((spawn) => {
                    const enemy = findEnemy(spawn)
                    if (!enemy) return null

                    return (
                        <li key={spawn.name} className="flex items-center justify-between gap-1.5">
                            <div>
                                {enemyName(spawn)}
                                <p className="flex flex-wrap gap-x-2 text-xs font-normal">
                                    <span>EXP {enemy.exp.toLocaleString('en-US')}</span>
                                    <span>BP {enemy.bp.toLocaleString('en-US')}</span>
                                    <span>MP {enemy.mp.toLocaleString('en-US')}</span>
                                </p>
                                {enemy.vulnerable && <p className="text-xs font-normal text-soft">Vulnerable: {enemy.vulnerable}</p>}
                            </div>
                            <p className="min-w-16 shrink-0 rounded-md border-2 border-green-700 bg-black px-2 py-0.5 text-center">HP {enemy.hp.toLocaleString('en-US')}</p>
                        </li>
                    )
                })}
            </ul>

            <dl className="-mx-5 mt-4 grid grid-cols-3 border-t border-red-700 px-2 pt-3 text-center font-semibold">
                {totals.map(({ label, value }) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd className="mt-2">{value.toLocaleString('en-US')}</dd>
                    </div>
                ))}
            </dl>
        </InfoBox>
    )
}
