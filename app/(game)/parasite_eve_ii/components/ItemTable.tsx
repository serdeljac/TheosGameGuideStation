import { AREAS, displayName, findIconType, findItem, isRoomOpen, type MapNode, type Trigger, type Zone } from '../data'
import { ItemIcon } from './MapIcon'

type Props = {
    zone: Zone
    nodes: MapNode[]
    trigger: Trigger
    selectedArea: string | null
    selectedNode: string | null
    onSelect: (areaId: string) => void
}

// Every item on the current map, grouped by area
export default function ItemTable({ zone, nodes, trigger, selectedArea, selectedNode, onSelect }: Props) {
    // Only the areas on this map that have at least one item
    const areas = AREAS.filter((area) => area.zone === zone.id && nodes.some((node) => node.area === area.id))

    if (areas.length === 0) return <p className="p-6 text-soft">No items on this map.</p>

    return (
        <table className="w-full text-left">
            {/* The column names stay in view while you scroll */}
            <thead className="sticky top-0 z-1 bg-background text-sm text-soft">
                <tr>
                    <th className="py-3 pl-4">Item</th>
                    <th className="px-2 py-3">Area</th>
                    <th className="py-3 pr-4 pl-2 text-right whitespace-nowrap">BP Reward</th>
                </tr>
            </thead>

            {/* One <tbody> per area. Clicking anywhere in it selects that area on the map */}
            {areas.map((area) => {
                const isOpen = isRoomOpen(area, trigger)

                return (
                    <tbody
                        key={area.id}
                        id={`items-${area.id}`}
                        onClick={() => onSelect(area.id)}
                        className={`cursor-pointer border-t border-accent/60 transition-colors ${
                            area.id === selectedArea ? 'bg-accent/35' : 'hover:bg-accent/15'
                        }`}
                    >
                        {nodes.filter((node) => node.area === area.id).map((node, index) => {
                            const item = findItem(node)
                            const areaName = isOpen ? area.name : `${area.name} (closed)`

                            return (
                                <tr key={node.id} className={`${isOpen ? '' : 'opacity-60'} ${node.id === selectedNode ? 'bg-accent/50' : ''}`}>
                                    <td className="flex items-center gap-3 py-1.5 pl-4">
                                        <ItemIcon type={findIconType(node)} />
                                        <span>{displayName(node)}</span>
                                    </td>
                                    <td className="px-2">
                                        {/* The first name in each group is a button, so the Tab key can reach the group too */}
                                        {index === 0 ? (
                                            <button type="button" aria-pressed={area.id === selectedArea} className="cursor-pointer text-left">
                                                {areaName}
                                            </button>
                                        ) : (
                                            areaName
                                        )}
                                    </td>
                                    <td className="pr-4 pl-2 text-right">{item?.bpReward?.toLocaleString('en-US') ?? '-'}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                )
            })}
        </table>
    )
}
