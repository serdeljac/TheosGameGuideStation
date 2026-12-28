import { AREAS, ZONES, displayName, findItem, type MapNode } from '../data'
import ItemIcon from './ItemIcon'

type Props = {
    nodes: MapNode[]
    selectedArea: string | null
    selectedNode: string | null
    onSelect: (node: MapNode) => void
}

// The items in the list it gets, grouped by area. The maps are in the same order as in the walkthrough
export default function ItemTable({ nodes, selectedArea, selectedNode, onSelect }: Props) {
    const groups = ZONES.flatMap((zone) =>
        AREAS.filter((area) => area.zone === zone.id).map((area) => ({ zone, area, items: nodes.filter((node) => node.area === area.id) })),
    ).filter((group) => group.items.length > 0)

    return (
        // max-sm: on phones the table is wider than the screen, so you can swipe it sideways
        <table className="w-full text-left max-sm:w-max">
            {/* The column names stay in view while you scroll, right below the header of the site */}
            <thead className="sticky top-11 z-1 bg-background text-sm text-soft">
                <tr>
                    <th className="py-3 pl-4">Item</th>
                    <th className="px-2 py-3">Map</th>
                    <th className="px-2 py-3">Area</th>
                    <th className="py-3 pr-4 pl-2 text-right whitespace-nowrap">BP Reward</th>
                </tr>
            </thead>

            {/* One <tbody> per area. The area you picked on the map is highlighted */}
            {groups.map(({ zone, area, items }) => (
                <tbody key={area.id} className={`border-t border-accent/60 ${area.id === selectedArea ? 'bg-accent/35' : ''}`}>
                    {items.map((node) => (
                        <tr key={node.id} onClick={() => onSelect(node)} className={`cursor-pointer transition-colors ${node.id === selectedNode ? 'bg-accent/50' : 'hover:bg-accent/15'}`}>
                            <td className="py-1.5 pl-4">
                                {/* A button, so the Tab key can reach the item too */}
                                <button type="button" className="flex cursor-pointer items-center gap-3 text-left">
                                    {/* em = the size of the text, so the icon is 1.4 times as high as the text */}
                                    <ItemIcon node={node} className="h-[1.4em] w-auto" />
                                    {displayName(node)}
                                </button>
                            </td>
                            <td className="px-2">{zone.name}</td>
                            <td className="px-2">{area.name}</td>
                            <td className="pr-4 pl-2 text-right">{findItem(node)?.bpReward?.toLocaleString('en-US') ?? '-'}</td>
                        </tr>
                    ))}
                </tbody>
            ))}
        </table>
    )
}
