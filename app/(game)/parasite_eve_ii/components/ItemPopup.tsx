import type { CSSProperties } from 'react'
import { displayName, fillNames, findIconType, findItem, type MapNode } from '../data'
import MapBox from './MapBox'
import { ItemIcon } from './MapIcon'

// The type of an item, by its sheet. Weapons and points of interest have their own "type" column, which is used instead
const TYPES: Record<string, string> = {
    items: 'Inventory',
    keyitems: 'Key',
    ammo: 'Ammo',
    armor: 'Armor',
}

type Props = {
    node: MapNode
    sameSpot: MapNode[]
    onSelect: (areaId: string, nodeId?: string) => void
}

// The box with an item's details, next to its icon on the map
export default function ItemPopup({ node, sameSpot, onSelect }: Props) {
    const item = findItem(node)

    // Every item sheet has different columns, so the ones without a value are removed.
    // Stats are short: they go two to a row. Texts get a row of their own
    const stats = [
        { label: 'BP Cost', value: item?.bpCost?.toLocaleString('en-US') },
        { label: 'BP Reward', value: item?.bpReward?.toLocaleString('en-US') },
        { label: 'Rank needed', value: item?.rankNeeded },
        { label: 'Capacity', value: item?.capacity },
        { label: 'Weight', value: item?.weight },
        { label: 'Range', value: item?.range },
        { label: 'Rate', value: item?.rate },
        { label: 'Caliber', value: item?.caliber },
        { label: 'Power', value: item?.power },
        { label: 'Qty per buy', value: item?.qtyPerBuy },
        { label: 'Max qty', value: item?.maxQty },
        { label: 'HP', value: item?.hp },
        { label: 'MP', value: item?.mp },
        { label: 'Attachments', value: item?.attachments },
    ].filter((stat) => stat.value !== undefined)

    const texts = [
        // The notes belong to this spot on the map, not to the item, so they come from the node
        { label: 'Notes', value: node.notes },
        { label: 'Hidden name', value: item?.hiddenName },
        { label: 'Type', value: item?.type ?? TYPES[node.sheet] },
        { label: 'Attribute', value: item?.attribute },
        { label: 'Attribute 1', value: item?.attribute1 },
        { label: 'Attribute 2', value: item?.attribute2 },
        { label: 'R1', value: item?.r1 },
        { label: 'R2', value: item?.r2 },
        { label: 'Ammo', value: item?.ammo },
        { label: 'Attach', value: item?.attach },
        { label: 'Consume', value: item?.consume },
        { label: 'Used', value: item?.usage },
        { label: 'Acquired', value: item?.acquired },
        { label: 'Location', value: item?.location },
        { label: 'Description', value: item?.description },
    ].filter((text) => text.value !== undefined)

    // Where the icon is, as a percentage of the map, so the box follows it at every screen size
    const { x = 0, y = 0 } = node
    const position = {
        '--x': `${((x + 61) / 4096) * 100}%`,
        '--below': `${((y + 180) / 3554) * 100}%`,
        '--above': `${100 - ((y - 20) / 3554) * 100}%`,
    } as CSSProperties

    // The box opens under the icon. In the lower half of the map it opens above it, except on phones
    const isLow = y > 3554 / 2

    return (
        <MapBox
            title={displayName(node)}
            icon={<ItemIcon type={findIconType(node)} />}
            style={position}
            // clamp() centres the box on the icon, but never lets it past the sides of the map
            className={`top-(--below) left-[clamp(0.5rem,var(--x)-9rem,100%-18.5rem)] bg-background ring-accent ${isLow ? 'sm:top-auto sm:bottom-(--above)' : ''}`}
            onClose={() => onSelect(node.area)}
        >
            {/* When items share one icon: a button for each, to switch between them */}
            {sameSpot.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                    {sameSpot.map((other) => (
                        <button
                            key={other.id}
                            type="button"
                            aria-pressed={other.id === node.id}
                            onClick={() => onSelect(other.area, other.id)}
                            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-accent ${
                                other.id === node.id ? 'bg-accent text-on-accent' : 'hover:bg-accent/30'
                            }`}
                        >
                            {displayName(other)}
                        </button>
                    ))}
                </div>
            )}

            {stats.length > 0 && (
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {stats.map(({ label, value }) => (
                        <div key={label} className="flex justify-between gap-2">
                            <dt className="text-soft">{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            )}

            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                {texts.map(({ label, value }) => (
                    <div key={label} className="contents">
                        <dt className="text-soft">{label}</dt>
                        <dd className="first-letter:uppercase">{fillNames(value ?? '')}</dd>
                    </div>
                ))}
            </dl>
        </MapBox>
    )
}
