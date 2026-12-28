import Image from 'next/image'
import type { Zone } from '../data'
import { MAPS } from '../data/maps'

type Props = {
    maps: Zone[]
    // The number of the map that's open: 0 is the first one
    mapIndex: number
    onChange: (index: number) => void
}

// The small map pictures against the left side of the big map: one for each map you can visit in this goal
export default function MapNav({ maps, mapIndex, onChange }: Props) {
    return (
        <nav aria-label="Maps" className="relative shrink-0 bg-black sm:w-20 2xl:w-24">
            {/* Phones: rows below the map. From sm up: one column, exactly as high as the map (absolute inset-0). With many maps the pictures get less high, so they always fit */}
            <div className="grid grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] gap-1.5 p-1.5 sm:absolute sm:inset-0 sm:flex sm:flex-col">
                {maps.map((zone, index) => (
                    <button
                        key={zone.id}
                        type="button"
                        title={zone.name}
                        aria-pressed={index === mapIndex}
                        onClick={() => onChange(index)}
                        className={`min-h-0 cursor-pointer overflow-hidden rounded-md outline-none transition focus-visible:ring-2 focus-visible:ring-white ${
                            index === mapIndex ? 'ring-3 ring-accent-2' : 'brightness-60 ring-1 ring-accent hover:brightness-100'
                        }`}
                    >
                        {/* sizes: the picture is small here, so the browser downloads a small version */}
                        <Image src={MAPS[zone.id]} alt={zone.name} sizes="120px" className="size-full object-cover" />
                    </button>
                ))}
            </div>
        </nav>
    )
}
