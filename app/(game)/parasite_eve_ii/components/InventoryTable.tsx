import Image from 'next/image'
import type { Item } from '../data'
import { ICONS } from '../data/icons'
import NoteText from './NoteText'

const FIRST_COLUMN = 'py-3 pr-3 pl-4 max-xl:sticky max-xl:left-0 max-xl:z-1 max-xl:bg-background'

type Column = { label: string; field: keyof Item; className?: string; showRank?: boolean }

type Props = {
    title: string
    items: Item[]
    columns: Column[]
}

function showValue(value?: string | number) {
    if (value === undefined) return null
    if (typeof value === 'number') return value.toLocaleString('en-US')
    return <NoteText text={value} />
}

export default function InventoryTable({ title, items, columns }: Props) {
    return (
        <section className="rounded-xl bg-background/85 ring-2 ring-accent/60 max-xl:overflow-x-auto">
            <h2 className="sticky left-0 p-4 text-center text-2xl font-bold">{title}</h2>
            <table className="w-full text-left max-2xl:text-xs max-xl:min-w-3xl">
                <thead className="sticky top-11 z-2 bg-background text-soft">
                    <tr>
                        <th className={FIRST_COLUMN}>Name</th>
                        {columns.map((column) => (
                            <th key={column.field} className={`px-2 last:pr-4 ${column.className ?? ''}`}>
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {items.map((item) => (
                        <tr key={item.id} className="border-t border-accent/60 transition-colors hover:bg-accent/15">
                            <th className={FIRST_COLUMN}>
                                <div className="flex items-start gap-2">
                                    <Image src={ICONS[item.iconId ?? 'unknown']} alt="" unoptimized className="h-[1lh] w-auto max-w-none shrink-0" />
                                    {item.name}
                                </div>
                                {item.hiddenName && (
                                    <div className="mt-1 flex items-start gap-2 font-normal text-soft">
                                        <Image src={ICONS.unknown} alt="" unoptimized className="h-[1lh] w-auto max-w-none shrink-0" />
                                        {item.hiddenName}
                                    </div>
                                )}
                            </th>
                            {columns.map((column) => (
                                <td key={column.field} className={`px-2 py-2 last:pr-4 ${column.className ?? ''}`}>
                                    {column.showRank && item.rankNeeded && <span className="font-semibold text-orange-400">Rank {item.rankNeeded}. </span>}
                                    {showValue(item[column.field])}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}
