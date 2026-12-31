import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { AREAS, displayName, enemyName, findBattle, findIcon, findSameSpot, isRoomOpen, type MapNode, type Mode, type Trigger, type Zone } from '../data'
import { MAPS } from '../data/maps'
import ItemIcon from './ItemIcon'
import MapLabel from './MapLabel'

const ICON_WIDTH = 'w-5 sm:w-[28px]'
const BIG_ICON_WIDTH = 'w-5 sm:w-[37px]'

const isBig = (node: MapNode) => ['telephone', 'storage'].includes(findIcon(node))

function buttonProps(label: string, onPress: () => void) {
    return {
        role: 'button',
        tabIndex: 0,
        'aria-label': label,
        onClick: onPress,
        onKeyDown: (event: KeyboardEvent) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            onPress()
        },
    }
}

function findCenter(node: MapNode) {
    const half = isBig(node) ? 80 : 61
    return { x: (node.x ?? 0) + half, y: (node.y ?? 0) + half }
}

function findMouse(event: PointerEvent<SVGPathElement>) {
    const map = event.currentTarget.ownerSVGElement!.getBoundingClientRect()
    return {
        x: ((event.clientX - map.left) / map.width) * 4096,
        y: ((event.clientY - map.top) / map.height) * 3554,
    }
}

type Props = {
    zone: Zone
    nodes: MapNode[]
    trigger: Trigger
    mode: Mode
    selectedArea: string | null
    selectedNode: string | null
    onSelect: (areaId: string, nodeId: string | null) => void
}

export default function ZoneMap({ zone, nodes, trigger, mode, selectedArea, selectedNode, onSelect }: Props) {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null)
    const [hoveredRoom, setHoveredRoom] = useState<{ id: string; x: number; y: number } | null>(null)

    const map = MAPS[zone.id]
    if (!map) return <p className="bg-background/85 p-10 text-center">The map for {zone.name} is coming soon.</p>

    const rooms = AREAS.filter((area) => area.zone === zone.id)
    const openRooms = rooms.filter((room) => isRoomOpen(room, trigger))
    const battles = openRooms.flatMap((room) => {
        const battle = findBattle(room, trigger, mode)
        return battle ? [{ room, battle }] : []
    })
    const hoveredName = rooms.find((room) => room.id === hoveredRoom?.id)?.name
    const hoveredEnemies = battles.find(({ room }) => room.id === hoveredRoom?.id)?.battle.enemies.map(enemyName) ?? []

    const isClosed = (node: MapNode) => !openRooms.some((room) => room.id === node.area)
    const icons = nodes
        .filter((node) => node.x !== undefined && rooms.some((room) => room.id === node.area) && findSameSpot(node, nodes)[0] === node)
        .sort((a, b) => Number(isClosed(b)) - Number(isClosed(a)))
    const isSelected = (node: MapNode) => findSameSpot(node, nodes).some((other) => other.id === selectedNode)
    const labelNode = icons.find((node) => node.id === hoveredNode)

    return (
        <div className="relative">
            <Image src={map} alt={`Map of ${zone.name}`} loading="eager" sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />

            <svg viewBox="0 0 4096 3554" className="absolute inset-0 size-full">
                {rooms.map((room) => {
                    const isOpen = openRooms.includes(room)
                    const battle = battles.find((other) => other.room === room)?.battle
                    const isPicked = selectedArea === room.id

                    let label = room.name
                    let color = isPicked ? 'fill-accent/60' : 'fill-transparent hover:fill-accent/35'
                    if (!isOpen) {
                        label = `${room.name} (closed)`
                        color = isPicked ? 'fill-accent/60' : 'fill-black stroke-black stroke-12 opacity-65 hover:opacity-50 focus-visible:opacity-100'
                    }
                    if (battle) {
                        label = `${room.name}, battle: ${battle.enemies.map(enemyName).join(', ')}`
                        color = isPicked ? 'fill-red-700/75' : 'fill-red-600/55 hover:fill-red-600/70'
                    }

                    return (
                        <path
                            key={room.id}
                            d={room.shape}
                            {...buttonProps(label, () => onSelect(room.id, battle?.id ?? selectedNode))}
                            onPointerMove={(event) => setHoveredRoom({ id: room.id, ...findMouse(event) })}
                            onPointerLeave={() => setHoveredRoom(null)}
                            aria-pressed={isPicked}
                            className={`cursor-pointer outline-none transition focus-visible:fill-accent/75 ${color}`}
                        />
                    )
                })}
            </svg>

            {icons.map((node) => (
                <div
                    key={node.id}
                    {...buttonProps(`${findSameSpot(node, nodes).map(displayName).join(', ')}${isClosed(node) ? ' (closed)' : ''}`, () => onSelect(node.area, isSelected(node) ? selectedNode : node.id))}
                    onPointerEnter={() => setHoveredNode(node.id)}
                    onPointerLeave={() => setHoveredNode(null)}
                    style={{ left: `${(findCenter(node).x / 4096) * 100}%`, top: `${(findCenter(node).y / 3554) * 100}%` }}
                    className={`absolute -translate-1/2 cursor-pointer outline-none hover:z-1 hover:brightness-125 focus-visible:z-1 focus-visible:brightness-150 ${isSelected(node) ? 'z-1' : ''}`}
                >
                    <ItemIcon node={node} className={`${isBig(node) ? BIG_ICON_WIDTH : ICON_WIDTH} ${isClosed(node) ? 'brightness-50 grayscale' : ''}`} />
                    {isSelected(node) && <span className="absolute inset-0 border-2 border-[#ffe600] motion-safe:animate-pulse sm:border-3" />}
                </div>
            ))}

            {labelNode && <MapLabel lines={findSameSpot(labelNode, nodes).map(displayName)} {...findCenter(labelNode)} above={26} />}
            {hoveredRoom && hoveredName && <MapLabel lines={[hoveredName, ...hoveredEnemies]} x={hoveredRoom.x} y={hoveredRoom.y - 50} />}
        </div>
    )
}
