import Image from 'next/image'
import type { Zone } from '../data'
import { MAPS } from '../data/maps'

type Props = {
    maps: Zone[]
    // The number of the map that's open: 0 is the first one
    mapIndex: number
    onChange: (index: number) => void
}

// The small map pictures below the big map: one for each map you can visit in this goal
export default function MapNav({ maps, mapIndex, onChange }: Props) {
    return (
        // auto-fill: as many pictures next to each other as fit, each at least 5rem (80px) wide
        <nav aria-label="Maps" className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-2">
            {maps.map((zone, index) => (
                <button
                    key={zone.id}
                    type="button"
                    title={zone.name}
                    aria-pressed={index === mapIndex}
                    onClick={() => onChange(index)}
                    className={`cursor-pointer overflow-hidden rounded-md outline-none transition focus-visible:ring-2 focus-visible:ring-white ${
                        index === mapIndex ? 'ring-3 ring-accent-2' : 'brightness-60 ring-1 ring-accent hover:brightness-100'
                    }`}
                >
                    {/* sizes: the picture is small here, so the browser downloads a small version */}
                    <Image src={MAPS[zone.id]} alt={zone.name} sizes="120px" className="h-auto w-full" />
                </button>
            ))}
        </nav>
    )
}
