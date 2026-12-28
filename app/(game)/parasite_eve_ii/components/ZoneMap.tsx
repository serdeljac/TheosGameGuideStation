import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { AREAS, displayName, enemyName, findBattle, findIconType, isRoomOpen, type MapNode, type Mode, type Trigger, type Zone } from '../data'
import { MAPS } from '../data/maps'
import EnemyPopup from './EnemyPopup'
import ItemPopup from './ItemPopup'
import MapIcon from './MapIcon'
import MapLabel from './MapLabel'

// Makes a drawn shape work like a real button, also with the keyboard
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

// Where the mouse is on the map, on the 4096 x 3554 grid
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
    onSelect: (areaId: string, nodeId?: string) => void
}

export default function ZoneMap({ zone, nodes, trigger, mode, selectedArea, selectedNode, onSelect }: Props) {
    // The icon or the room under the mouse. The room's label follows the mouse, so its place is saved too
    const [hoveredNode, setHoveredNode] = useState<string | null>(null)
    const [hoveredRoom, setHoveredRoom] = useState<{ id: string; x: number; y: number } | null>(null)

    const map = MAPS[zone.id]
    if (!map) return <p className="bg-background/85 p-10 text-center">The map for {zone.name} is coming soon.</p>

    const rooms = AREAS.filter((area) => area.zone === zone.id)
    const openRooms = rooms.filter((room) => isRoomOpen(room, trigger))
    // The rooms where you have to fight during this trigger, each with its battle
    const battles = openRooms.flatMap((room) => {
        const battle = findBattle(room, trigger, mode)
        return battle ? [{ room, battle }] : []
    })
    // The box that is open: of an item or of a battle
    const openNode = nodes.find((node) => node.id === selectedNode)
    const openBattle = battles.find(({ battle }) => battle.id === selectedNode)
    // The enemies for the label. The box shows them too, so a room with an open box gets only its id
    const hoveredBattle = battles.find(({ room }) => room.id === hoveredRoom?.id)
    const hoveredEnemies = hoveredBattle && hoveredBattle !== openBattle ? hoveredBattle.battle.enemies.map(enemyName) : []

    // All items at the same spot as this one. In the Water Tank, three items share one icon
    const sameSpot = (node: MapNode) => nodes.filter((other) => other.area === node.area && other.x === node.x && other.y === node.y)
    // One icon per spot: only the first item of each spot is drawn. An item without x isn't in the drawing yet
    const icons = nodes.filter((node) => node.x !== undefined && openRooms.some((room) => room.id === node.area) && sameSpot(node)[0] === node)
    // Is the box of this icon open?
    const isSelected = (node: MapNode) => sameSpot(node).some((other) => other.id === selectedNode)
    // The box shows the name too, so an icon with an open box gets no label
    const labelNode = icons.find((node) => node.id === hoveredNode && !isSelected(node))

    return (
        <div className="relative">
            <Image src={map} alt={`Map of ${zone.name}`} loading="eager" sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />

            {/* The clickable layer. It uses the same 4096 x 3554 grid as the picture, so the two always line up */}
            <svg viewBox="0 0 4096 3554" className="absolute inset-0 size-full">
                {/* Rooms: no colour when open, dark when closed, red when there is a battle */}
                {rooms.map((room) => {
                    const isOpen = openRooms.includes(room)
                    const battle = battles.find((other) => other.room === room)?.battle
                    const isPicked = selectedArea === room.id

                    let label = room.name
                    let color = isPicked ? 'fill-accent/60' : 'fill-transparent hover:fill-accent/35'
                    if (!isOpen) {
                        label = `${room.name} (closed)`
                        // The outline (stroke) reaches a little under the walls. Without it a thin light line shows around the room
                        color = isPicked ? 'fill-accent/60' : 'fill-black stroke-black stroke-12 opacity-65 hover:opacity-50 focus-visible:opacity-100'
                    }
                    if (battle) {
                        label = `${room.name}, battle: ${battle.enemies.map(enemyName).join(', ')}`
                        color = isPicked ? 'fill-red-700/75' : 'fill-red-600/55 hover:fill-red-600/70'
                    }
                    // Clicking a room with a battle opens its box, clicking it again closes it
                    const boxToOpen = battle?.id === selectedNode ? undefined : battle?.id

                    return (
                        <path
                            key={room.id}
                            d={room.shape}
                            {...buttonProps(label, () => onSelect(room.id, boxToOpen))}
                            onPointerMove={(event) => setHoveredRoom({ id: room.id, ...findMouse(event) })}
                            onPointerLeave={() => setHoveredRoom(null)}
                            aria-pressed={isPicked}
                            className={`cursor-pointer outline-none transition focus-visible:fill-accent/75 ${color}`}
                        />
                    )
                })}

                {/* Icons, only in rooms that are open. Clicking one opens its box, clicking it again closes it */}
                {icons.map((node) => (
                    <g
                        key={node.id}
                        transform={`translate(${node.x} ${node.y})`}
                        {...buttonProps(sameSpot(node).map(displayName).join(', '), () => onSelect(node.area, isSelected(node) ? undefined : node.id))}
                        onPointerEnter={() => setHoveredNode(node.id)}
                        onPointerLeave={() => setHoveredNode(null)}
                        className="cursor-pointer outline-none hover:brightness-125 focus-visible:brightness-150"
                    >
                        <MapIcon type={findIconType(node)} />
                    </g>
                ))}
            </svg>

            {/* The labels: the name of an icon (each item on its own line), or the id of a room with its enemies */}
            {labelNode && <MapLabel lines={sameSpot(labelNode).map(displayName)} x={(labelNode.x ?? 0) + 61} y={(labelNode.y ?? 0) - 20} />}
            {hoveredRoom && <MapLabel lines={[hoveredRoom.id, ...hoveredEnemies]} x={hoveredRoom.x} y={hoveredRoom.y - 50} />}

            {openNode && <ItemPopup node={openNode} sameSpot={sameSpot(openNode)} onSelect={onSelect} />}
            {openBattle && <EnemyPopup {...openBattle} onClose={() => onSelect(openBattle.room.id)} />}
        </div>
    )
}
