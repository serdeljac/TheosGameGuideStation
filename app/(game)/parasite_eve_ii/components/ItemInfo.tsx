import { AREAS, ZONES, displayName, fillNames, findItem, type MapNode } from '../data'
import InfoBox from './InfoBox'
import ItemIcon from './ItemIcon'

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

// The details of the item you picked
export default function ItemInfo({ node, sameSpot, onSelect }: Props) {
    const item = findItem(node)
    const area = AREAS.find((area) => area.id === node.area)
    const zone = ZONES.find((zone) => zone.id === area?.zone)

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
        { label: 'Map', value: zone?.name },
        { label: 'Area', value: area?.name },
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

    return (
        <InfoBox
            title={displayName(node)}
            icon={<ItemIcon node={node} />}
            className="bg-background/85 ring-accent"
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
        </InfoBox>
    )
}
