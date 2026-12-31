import Image from 'next/image'
import { findIcon, type MapNode } from '../data'
import { ICONS } from '../data/icons'

export default function ItemIcon({ node, className = '' }: { node: MapNode; className?: string }) {
    return <Image src={ICONS[findIcon(node)]} alt="" unoptimized className={`max-w-none shrink-0 ${className}`} />
}
