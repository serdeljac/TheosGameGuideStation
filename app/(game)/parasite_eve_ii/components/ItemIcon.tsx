import Image from 'next/image'
import { findIcon, type MapNode } from '../data'
import { ICONS } from '../data/icons'

// The picture of an item, on the map, in the table and in the details.
// className: for another size. Without it, the picture shows at its own size (62 x 66).
// unoptimized: the browser gets the file as it is. max-w-none and shrink-0: the picture never gets squeezed
export default function ItemIcon({ node, className = '' }: { node: MapNode; className?: string }) {
    return <Image src={ICONS[findIcon(node)]} alt="" unoptimized className={`max-w-none shrink-0 ${className}`} />
}
