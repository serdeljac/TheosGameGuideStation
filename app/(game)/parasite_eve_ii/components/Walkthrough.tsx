'use client'

import { useState } from 'react'
import { AREAS, BATTLES, ENEMIES, MODES, NODES, TRIGGERS, fillNames, findBattle, findIcon, findMaps, findSameSpot, isRoomOpen, type MapNode, type Mode } from '../data'
import EnemyInfo from './EnemyInfo'
import EnemyTable from './EnemyTable'
import ItemInfo from './ItemInfo'
import ItemTable from './ItemTable'
import MapNav from './MapNav'
import ModeNav from './ModeNav'
import WalkthroughNotes from './WalkthroughNotes'
import ZoneMap from './ZoneMap'

const PANEL = 'rounded-xl bg-background/85 ring-2 ring-accent/60'
const TABLE_TITLE = 'p-4 text-center text-2xl font-bold'
const BUTTON = 'cursor-pointer transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-40'

const ALWAYS_VISIBLE = ['telephone', 'storage']

const DISCS = [...new Set(TRIGGERS.map((trigger) => trigger.disc))]

function goalName(index: number) {
    return `#${index + 1} ${fillNames(TRIGGERS[index].end)}`
}

export default function Walkthrough() {
    const [mode, setMode] = useState(MODES[0])
    const [step, setStep] = useState(0)
    const [mapIndex, setMapIndex] = useState(0)
    const [showIcons, setShowIcons] = useState(true)
    const [selectedArea, setSelectedArea] = useState<string | null>(null)
    const [selectedNode, setSelectedNode] = useState<string | null>(null)

    const trigger = TRIGGERS[step]
    const maps = findMaps(trigger)
    const zone = maps[mapIndex]
    const nodes = NODES.filter((node) => node.modes.includes(mode.id))
    const mapNodes = showIcons ? nodes : nodes.filter((node) => ALWAYS_VISIBLE.includes(findIcon(node)))

    const openRooms = AREAS.filter((area) => isRoomOpen(area, trigger))
    const items = nodes.filter((node) => openRooms.some((room) => room.id === node.area))
    const spawns = openRooms.flatMap((room) => findBattle(room, trigger, mode)?.enemies ?? [])
    const battleMaps = openRooms.filter((room) => findBattle(room, trigger, mode)).map((room) => room.zone)
    const enemies = ENEMIES.map((enemy) => ({
        ...enemy,
        qty: spawns.filter((spawn) => spawn.name === enemy.name).reduce((sum, spawn) => sum + spawn.qty, 0),
    })).filter((enemy) => enemy.qty > 0)

    const openNode = nodes.find((node) => node.id === selectedNode)
    const openBattle = BATTLES.find((battle) => battle.id === selectedNode)
    const battleRoom = AREAS.find((area) => area.id === openBattle?.area)

    function select(areaId: string | null, nodeId: string | null = null) {
        setSelectedArea(areaId)
        setSelectedNode(nodeId)
    }

    function showItem(node: MapNode) {
        const zoneId = AREAS.find((area) => area.id === node.area)?.zone
        setMapIndex(maps.findIndex((other) => other.id === zoneId))
        select(node.area, node.id)
        document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' })
    }

    function goToMode(newMode: Mode) {
        setMode(newMode)
        select(null)
    }

    function goToMap(index: number) {
        setMapIndex(index)
        select(null)
    }

    function goToStep(index: number) {
        const sameMap = findMaps(TRIGGERS[index]).findIndex((other) => other.id === zone?.id)
        setStep(index)
        goToMap(sameMap === -1 ? 0 : sameMap)
    }

    return (
        <>
            <ModeNav mode={mode} onChange={goToMode} />

            <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] xl:grid-cols-[minmax(18rem,1fr)_minmax(0,2.25fr)_minmax(18rem,1fr)] xl:grid-rows-1">
                <section className={`${PANEL} p-6 lg:row-span-2 xl:row-span-1`}>
                    <h2 className="mb-4 text-center text-2xl font-bold">Walkthrough</h2>

                    <div className="relative rounded-md bg-background px-8 py-2 text-center text-lg text-balance font-bold ring-1 ring-accent transition hover:ring-accent-2 has-focus-visible:ring-2 has-focus-visible:ring-white">
                        <p aria-hidden="true">{goalName(step)}</p>
                        <svg viewBox="0 0 10 10" aria-hidden="true" className="absolute top-1/2 right-4 size-3 -translate-y-1/2 fill-foreground"><path d="m0 2 5 7 5-7z" /></svg>
                        <select
                            aria-label="Goal"
                            value={step}
                            onChange={(event) => goToStep(Number(event.target.value))}
                            className="absolute inset-0 size-full cursor-pointer bg-background text-base font-normal text-foreground opacity-0"
                        >
                            {DISCS.map((disc) => (
                                <optgroup key={disc} label={`Disc ${disc}`}>
                                    {TRIGGERS.map((option, index) => option.disc === disc && (
                                        <option key={option.id} value={index}>
                                            {goalName(index)}
                                        </option>
                                    ))}
                                </optgroup>
                            ))}
                        </select>
                    </div>

                    <div className="mt-3 flex justify-center gap-8 text-lg">
                        <button type="button" onClick={() => goToStep(step - 1)} disabled={step === 0} className={`${BUTTON} text-foreground/60`}>
                            PREV
                        </button>
                        <button type="button" onClick={() => goToStep(step + 1)} disabled={step === TRIGGERS.length - 1} className={BUTTON}>
                            NEXT
                        </button>
                    </div>

                    <WalkthroughNotes trigger={trigger} />
                </section>

                <div id="map" className="flex scroll-mt-24 flex-col-reverse self-start border-4 border-black sm:scroll-mt-14 sm:flex-row">
                    <MapNav maps={maps} mapIndex={mapIndex} battleMaps={battleMaps} onChange={goToMap} />
                    <div className="relative min-w-0 flex-1">
                        {zone && (
                            <ZoneMap key={zone.id} zone={zone} nodes={mapNodes} trigger={trigger} mode={mode} selectedArea={selectedArea} selectedNode={selectedNode} onSelect={select} />
                        )}
                        <button
                            type="button"
                            onClick={() => setShowIcons(!showIcons)}
                            className={`${BUTTON} absolute top-1 right-1 z-2 rounded-full bg-background px-2 py-0.5 text-xs font-semibold ring-1 ring-accent 2xl:top-2 2xl:right-2 2xl:px-3 2xl:py-1 2xl:text-sm`}
                        >
                            {showIcons ? 'Hide icons' : 'Show icons'}
                        </button>
                    </div>
                </div>

                <section aria-label="Details" className="min-w-0">
                    {openNode && <ItemInfo node={openNode} sameSpot={findSameSpot(openNode, nodes)} onSelect={select} />}
                    {openBattle && battleRoom && <EnemyInfo room={battleRoom} battle={openBattle} onClose={() => select(battleRoom.id)} />}
                    {!selectedNode && <p className={`${PANEL} h-full p-6 text-center text-soft`}>Click an icon or a red room on the map to see the details here.</p>}
                </section>
            </div>

            <div className="mt-6 grid items-start gap-6 xl:grid-cols-[4fr_5fr] 2xl:grid-cols-2">
                <section className={`${PANEL} min-w-0 max-sm:overflow-x-auto`}>
                    <h2 className={TABLE_TITLE}>Items</h2>
                    {items.length === 0 && <p className="p-6 pt-0 text-center text-soft">{nodes.length > 0 ? 'No items in this trigger.' : `No items added for ${mode.name} yet.`}</p>}
                    {items.length > 0 && <ItemTable nodes={items} selectedArea={selectedArea} selectedNode={selectedNode} onSelect={showItem} />}
                </section>

                <section className={`${PANEL} min-w-0 max-sm:overflow-x-auto`}>
                    <h2 className={TABLE_TITLE}>Enemies</h2>
                    {enemies.length === 0 && <p className="p-6 pt-0 text-center text-soft">{BATTLES.some((battle) => battle.mode === mode.id) ? 'No enemies in this trigger.' : `No enemies added for ${mode.name} yet.`}</p>}
                    {enemies.length > 0 && <EnemyTable enemies={enemies} />}
                </section>
            </div>
        </>
    )
}
