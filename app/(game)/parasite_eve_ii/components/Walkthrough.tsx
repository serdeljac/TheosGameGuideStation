'use client'

import { useState } from 'react'
import { MODES, NODES, TRIGGERS, fillNames, findIconType, findMaps, type Mode } from '../data'
import ItemTable from './ItemTable'
import { MapIconColors } from './MapIcon'
import MapNav from './MapNav'
import ModeNav from './ModeNav'
import WalkthroughNotes from './WalkthroughNotes'
import ZoneMap from './ZoneMap'

// Class names used more than once
const PANEL = 'rounded-xl bg-background/85 ring-2 ring-accent/60'
const BUTTON = 'cursor-pointer transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40'

// These icons stay on the map when the others are hidden
const ALWAYS_VISIBLE = ['telephone', 'box']

// The number and name of a goal: "#1 Leave for Akropolis Tower"
function goalName(index: number) {
    return `#${index + 1} ${fillNames(TRIGGERS[index].end)}`
}

export default function Walkthrough() {
    // What the page remembers: the mode, the trigger, which of its maps, if the icons show, and what you clicked
    const [mode, setMode] = useState(MODES[0])
    const [step, setStep] = useState(0)
    const [mapIndex, setMapIndex] = useState(0)
    const [showIcons, setShowIcons] = useState(true)
    const [selectedArea, setSelectedArea] = useState<string | null>(null)
    // The item or the battle whose box is open on the map
    const [selectedNode, setSelectedNode] = useState<string | null>(null)

    const trigger = TRIGGERS[step]
    const maps = findMaps(trigger)
    const zone = maps[mapIndex]
    // Only the items that exist in the chosen mode. The table and the map both use this list
    const nodes = NODES.filter((node) => node.modes.includes(mode.id))
    const mapNodes = showIcons ? nodes : nodes.filter((node) => ALWAYS_VISIBLE.includes(findIconType(node)))

    function select(areaId: string | null, nodeId: string | null = null) {
        setSelectedArea(areaId)
        setSelectedNode(nodeId)
    }

    // Clicking the map also scrolls the table to that area. Only the table moves, so the map stays where it is
    function selectOnMap(areaId: string, nodeId?: string) {
        select(areaId, nodeId)
        const group = document.getElementById(`items-${areaId}`)
        // 44 = the height of the row with the column names
        if (group) group.closest('section')?.scrollTo({ top: group.offsetTop - 44, behavior: 'smooth' })
    }

    // Changes the items but keeps you on the same trigger and map
    function goToMode(newMode: Mode) {
        setMode(newMode)
        select(null)
    }

    function goToMap(index: number) {
        setMapIndex(index)
        select(null)
    }

    function goToStep(index: number) {
        setStep(index)
        goToMap(0)
    }

    return (
        <>
            {/* Invisible: the colours for all icons, on the map and in the table */}
            <MapIconColors />

            <ModeNav mode={mode} onChange={goToMode} />

            {/* Phones: one column, top to bottom. Large screens: notes and items on the left, map on the right */}
            <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_minmax(24rem,1fr)] lg:gap-x-12">
                {/* The goal and its notes */}
                <section className={`${PANEL} p-6`}>
                    {/* The goal is a dropdown. The real list (select) is invisible and lies on top of the text, because a select can't show a long goal on two lines */}
                    <div className="relative rounded-full bg-linear-to-r from-accent to-accent-2 px-8 py-2 text-center text-lg text-balance font-bold text-on-accent transition hover:brightness-110 has-focus-visible:ring-2 has-focus-visible:ring-white">
                        <p aria-hidden="true">{goalName(step)}</p>
                        <svg viewBox="0 0 10 10" aria-hidden="true" className="absolute top-1/2 right-4 size-3 -translate-y-1/2 fill-on-accent"><path d="m0 2 5 7 5-7z" /></svg>
                        <select
                            aria-label="Goal"
                            value={step}
                            onChange={(event) => goToStep(Number(event.target.value))}
                            className="absolute inset-0 size-full cursor-pointer bg-background text-base font-normal text-foreground opacity-0"
                        >
                            {TRIGGERS.map((option, index) => (
                                <option key={option.id} value={index}>
                                    {goalName(index)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mt-3 flex justify-between px-2 text-lg">
                        <button type="button" onClick={() => goToStep(step - 1)} disabled={step === 0} className={BUTTON}>
                            PREV
                        </button>
                        <button type="button" onClick={() => goToStep(step + 1)} disabled={step === TRIGGERS.length - 1} className={BUTTON}>
                            NEXT
                        </button>
                    </div>

                    <WalkthroughNotes trigger={trigger} />
                </section>

                <div className="self-start lg:row-span-2">
                    {/* The banner and the map share one black border, with nothing in between */}
                    <div className="border-4 border-black">
                        {/* Large screens: arrows, name, button in one row. Phones: the name gets its own row on top (order-first) */}
                        <div className="grid grid-cols-2 items-center gap-2 bg-linear-to-r from-accent to-accent-2 p-2 sm:grid-cols-[1fr_auto_1fr]">
                            <div className="flex gap-2">
                                <button type="button" aria-label="Previous map" onClick={() => goToMap(mapIndex - 1)} disabled={mapIndex === 0} className={`${BUTTON} rounded-full bg-background p-2.5`}>
                                    <svg viewBox="0 0 10 10" className="size-4 fill-accent-2"><path d="M8 0 1 5l7 5z" /></svg>
                                </button>
                                <button type="button" aria-label="Next map" onClick={() => goToMap(mapIndex + 1)} disabled={mapIndex === maps.length - 1} className={`${BUTTON} rounded-full bg-background p-2.5`}>
                                    <svg viewBox="0 0 10 10" className="size-4 fill-accent-2"><path d="m2 0 7 5-7 5z" /></svg>
                                </button>
                            </div>
                            <h2 className="order-first col-span-2 text-center text-xl font-bold text-on-accent sm:order-none sm:col-span-1">{zone?.name}</h2>
                            <button type="button" onClick={() => setShowIcons(!showIcons)} className={`${BUTTON} justify-self-end rounded-full bg-background px-4 py-2 text-sm font-semibold`}>
                                {showIcons ? 'Hide icons' : 'Show icons'}
                            </button>
                        </div>

                        {zone && (
                            <ZoneMap key={zone.id} zone={zone} nodes={mapNodes} trigger={trigger} mode={mode} selectedArea={selectedArea} selectedNode={selectedNode} onSelect={selectOnMap} />
                        )}
                    </div>

                    <MapNav maps={maps} mapIndex={mapIndex} onChange={goToMap} />
                </div>

                {/* The item table. It scrolls inside its box, so the map stays in view (lg:h-0 lg:min-h-full = exactly fill the space that's left) */}
                <section className={`${PANEL} max-h-96 overflow-y-auto [scrollbar-color:var(--accent)_transparent] lg:h-0 lg:max-h-none lg:min-h-full`}>
                    {nodes.length === 0 && <p className="p-6 text-soft">No items added for {mode.name} yet.</p>}
                    {zone && nodes.length > 0 && (
                        <ItemTable key={zone.id} zone={zone} nodes={nodes} trigger={trigger} selectedArea={selectedArea} selectedNode={selectedNode} onSelect={select} />
                    )}
                </section>
            </div>
        </>
    )
}
