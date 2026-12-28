import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { AREAS, displayName, enemyName, findBattle, findIcon, findSameSpot, isRoomOpen, type MapNode, type Mode, type Trigger, type Zone } from '../data'
import { MAPS } from '../data/maps'
import ItemIcon from './ItemIcon'
import MapLabel from './MapLabel'

// How wide the icons are on the map: 20px on phones (w-5), and on larger screens (sm and up) the size behind "sm:". The height follows
const ICON_WIDTH = 'w-5 sm:w-[28px]'
const BIG_ICON_WIDTH = 'w-5 sm:w-[37px]'

// Telephones and storage boxes are bigger than the other icons
const isBig = (node: MapNode) => ['telephone', 'storage'].includes(findIcon(node))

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

// The middle of an icon, on the 4096 x 3554 grid. x and y in nodes.json are the top left corner of the icon in the drawing:
// telephones and storage boxes are 160 wide there, all others 122
function findCenter(node: MapNode) {
    const half = isBig(node) ? 80 : 61
    return { x: (node.x ?? 0) + half, y: (node.y ?? 0) + half }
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
    // The name and the enemies for the label of the room under the mouse
    const hoveredName = rooms.find((room) => room.id === hoveredRoom?.id)?.name
    const hoveredEnemies = battles.find(({ room }) => room.id === hoveredRoom?.id)?.battle.enemies.map(enemyName) ?? []

    // Is this icon in a room you can't enter during this trigger?
    const isClosed = (node: MapNode) => !openRooms.some((room) => room.id === node.area)
    // One icon per spot: only the first item of each spot is drawn. An item without x isn't in the drawing yet
    const icons = nodes
        .filter((node) => node.x !== undefined && rooms.some((room) => room.id === node.area) && findSameSpot(node, nodes)[0] === node)
        // The ones in closed rooms go first. What is drawn later lies on top, so they never cover an icon you can reach
        .sort((a, b) => Number(isClosed(b)) - Number(isClosed(a)))
    // Is this icon the one you picked, or another item at the same spot?
    const isSelected = (node: MapNode) => findSameSpot(node, nodes).some((other) => other.id === selectedNode)
    const labelNode = icons.find((node) => node.id === hoveredNode)

    return (
        <div className="relative">
            <Image src={map} alt={`Map of ${zone.name}`} loading="eager" sizes="(min-width: 1280px) 50vw, (min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />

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
                    // Clicking a room with a battle shows its enemies, clicking it again hides them
                    const battleToShow = battle?.id === selectedNode ? undefined : battle?.id

                    return (
                        <path
                            key={room.id}
                            d={room.shape}
                            {...buttonProps(label, () => onSelect(room.id, battleToShow))}
                            onPointerMove={(event) => setHoveredRoom({ id: room.id, ...findMouse(event) })}
                            onPointerLeave={() => setHoveredRoom(null)}
                            aria-pressed={isPicked}
                            className={`cursor-pointer outline-none transition focus-visible:fill-accent/75 ${color}`}
                        />
                    )
                })}
            </svg>

            {/* Icons, greyed out when the room is closed. Clicking one shows its details and makes it glow, clicking it again undoes that.
                They lie on top of the svg and not inside it, because everything inside grows and shrinks with the map */}
            {icons.map((node) => (
                <div
                    key={node.id}
                    {...buttonProps(`${findSameSpot(node, nodes).map(displayName).join(', ')}${isClosed(node) ? ' (closed)' : ''}`, () => onSelect(node.area, isSelected(node) ? undefined : node.id))}
                    onPointerEnter={() => setHoveredNode(node.id)}
                    onPointerLeave={() => setHoveredNode(null)}
                    // left and top as a percentage, so the middle of the icon is at the same spot at every screen size
                    style={{ left: `${(findCenter(node).x / 4096) * 100}%`, top: `${(findCenter(node).y / 3554) * 100}%` }}
                    // z-1: the icon under the mouse and the one you picked come in front of the others
                    className={`absolute -translate-1/2 cursor-pointer outline-none hover:z-1 hover:brightness-125 focus-visible:z-1 focus-visible:brightness-150 ${isSelected(node) ? 'z-1' : ''}`}
                >
                    <ItemIcon node={node} className={`${isBig(node) ? BIG_ICON_WIDTH : ICON_WIDTH} ${isClosed(node) ? 'brightness-50 grayscale' : ''}`} />
                    {/* The one you picked: a bright yellow border on top of the black border of the picture, that slowly lights up and dims */}
                    {isSelected(node) && <span className="absolute inset-0 border-2 border-[#ffe600] motion-safe:animate-pulse sm:border-3" />}
                </div>
            ))}

            {/* The labels: the name of an icon (each item on its own line), or the name of a room with its enemies */}
            {labelNode && <MapLabel lines={findSameSpot(labelNode, nodes).map(displayName)} {...findCenter(labelNode)} above={26} />}
            {hoveredRoom && hoveredName && <MapLabel lines={[hoveredName, ...hoveredEnemies]} x={hoveredRoom.x} y={hoveredRoom.y - 50} />}
        </div>
    )
}
