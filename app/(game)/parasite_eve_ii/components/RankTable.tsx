import Image from 'next/image'
import { RANKS, findItemById } from '../data'
import type { Rank } from '../data'
import { ICONS } from '../data/icons'

function showExp({ expFrom, expTo }: Rank) {
    const from = expFrom.toLocaleString('en-US')
    if (expTo === undefined) return `${from}+`
    return `${from} - ${expTo.toLocaleString('en-US')}`
}

export default function RankTable() {
    return (
        <table className="w-full text-left max-2xl:text-sm">
            <thead className="sticky top-11 z-2 bg-background text-soft">
                <tr>
                    <th className="px-4 py-2 text-center">Rank</th>
                    <th className="px-2">EXP</th>
                    <th className="pr-4 pl-2">Item Unlocked in Shop</th>
                </tr>
            </thead>

            <tbody>
                {RANKS.map((row) => (
                    <tr key={row.rank} className="border-t border-accent/60 transition-colors hover:bg-accent/15">
                        <th className="px-4 text-center text-xl leading-none text-orange-400">{row.rank}</th>
                        <td className="px-2">{showExp(row)}</td>
                        <td className="py-1.5 pr-4 pl-2">
                            <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-3">
                                {row.items.map((id) => {
                                    const item = findItemById(id)

                                    return (
                                        <li key={id} className="flex items-start gap-2 font-semibold">
                                            <Image src={ICONS[item?.iconId ?? 'unknown']} alt="" unoptimized className="h-[1lh] w-auto max-w-none shrink-0" />
                                            <span>
                                                {item?.name}
                                                {item?.bpCost && <span className="text-green-400"> ({item.bpCost.toLocaleString('en-US')})</span>}
                                            </span>
                                        </li>
                                    )
                                })}
                            </ul>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
