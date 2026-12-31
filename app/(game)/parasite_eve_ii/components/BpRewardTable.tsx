import Image from 'next/image'
import type { Item } from '../data'
import { ICONS } from '../data/icons'

export default function BpRewardTable({ title, items }: { title: string; items: Item[] }) {
    const rows = items
        .map((item) => ({ ...item, bpReward: item.bpReward ?? 0 }))
        .filter((item) => item.bpReward > 0)
        .sort((a, b) => b.bpReward - a.bpReward)

    return (
        <section className="rounded-xl bg-background/85 ring-2 ring-accent/60">
            <h2 className="p-4 text-center text-2xl font-bold">{title}</h2>
            <table className="w-full text-left text-sm">
                <thead className="sticky top-11 z-2 bg-background text-soft">
                    <tr>
                        <th className="py-3 pr-2 pl-4">Name</th>
                        <th className="pr-4 pl-2 text-right whitespace-nowrap">BP Reward</th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map((item) => (
                        <tr key={item.id} className="border-t border-accent/60 transition-colors hover:bg-accent/15">
                            <th className="py-2 pr-2 pl-4">
                                <div className="flex items-start gap-2">
                                    <Image src={ICONS[item.iconId ?? 'unknown']} alt="" unoptimized className="h-[1lh] w-auto max-w-none shrink-0" />
                                    {item.name}
                                </div>
                            </th>
                            <td className="pr-4 pl-2 text-right">{item.bpReward.toLocaleString('en-US')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}
