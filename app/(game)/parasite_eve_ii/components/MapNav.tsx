import Image from 'next/image'
import type { Zone } from '../data'
import { MAPS } from '../data/maps'

type Props = {
    maps: Zone[]
    // The number of the map that's open: 0 is the first one
    mapIndex: number
    // The ids of the maps where you have to fight in this goal
    battleMaps: string[]
    onChange: (index: number) => void
}

// The small map pictures against the left side of the big map: one for each map you can visit in this goal
export default function MapNav({ maps, mapIndex, battleMaps, onChange }: Props) {
    return (
        <nav aria-label="Maps" className="relative shrink-0 bg-black sm:w-20 2xl:w-24">
            {/* Phones: rows below the map. From sm up: one column, exactly as high as the map (absolute inset-0). With many maps the pictures get less high, so they always fit */}
            <div className="grid grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] gap-1.5 p-1.5 sm:absolute sm:inset-0 sm:flex sm:flex-col">
                {maps.map((zone, index) => {
                    const isOpen = index === mapIndex
                    const hasBattle = battleMaps.includes(zone.id)

                    return (
                        <button
                            key={zone.id}
                            type="button"
                            title={zone.name}
                            aria-pressed={isOpen}
                            onClick={() => onChange(index)}
                            className={`group relative min-h-0 cursor-pointer overflow-hidden rounded-md outline-none transition focus-visible:ring-2 focus-visible:ring-white ${
                                isOpen ? 'ring-3 ring-accent-2' : 'ring-1 ring-accent/60 hover:ring-accent'
                            }`}
                        >
                            {/* Only the picture is darker when the map isn't open, so the red border below stays bright.
                                sizes: the picture is small here, so the browser downloads a small version */}
                            <Image
                                src={MAPS[zone.id]}
                                alt={hasBattle ? `${zone.name}, battle` : zone.name}
                                sizes="120px"
                                className={`size-full object-cover transition ${isOpen ? '' : 'brightness-60 group-hover:brightness-100'}`}
                            />
                            {/* A battle on this map: a red border that glows inwards, on top of the picture */}
                            {hasBattle && <span className="absolute inset-0 rounded-md border-2 border-red-600 shadow-[inset_0_0_10px_1px_var(--color-red-600)]" />}
                        </button>
                    )
                })}
            </div>
        </nav>
    )
}
