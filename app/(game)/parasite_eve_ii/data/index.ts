import zones from './zones.json'
import triggers from './triggers.json'
import areas from './areas.json'
import nodes from './nodes.json'
import walkthrough from './walkthrough.json'
import items from './items.json'
import keyitems from './keyitems.json'
import ammo from './ammo.json'
import weapons from './weapons.json'
import armor from './armor.json'
import interests from './interests.json'
import enemies from './enemies.json'
import spawns from './spawns.json'

// The shape of one row in each JSON file. A "?" means the field can be missing.
// Rooms and items on a map that isn't drawn yet have no shape, x and y
export type Mode = { id: string; name: string }
export type Zone = { id: string; name: string; order: number }
export type Trigger = { id: string; end: string; disc: number }
export type Area = { id: string; zone: string; name: string; openIn: string[]; shape?: string }
export type MapNode = {
    id: string
    area: string
    modes: string[]
    sheet: string
    item: string
    notes?: string
    qty?: number
    x?: number
    y?: number
}
// One type for all item sheets. Each sheet only fills in its own columns, so nearly everything can be missing
export type Item = {
    id: string
    // The name of the picture in assets/icons
    iconId?: string
    name: string
    hiddenName?: string
    type?: string
    description?: string
    location?: string
    acquired?: string
    usage?: string
    attach?: string
    consume?: string
    bpCost?: number
    bpReward?: number
    rankNeeded?: string
    // Weapons and ammo
    capacity?: string | number
    weight?: number
    range?: string | number
    rate?: string | number
    r1?: string
    r2?: string
    ammo?: string
    caliber?: string
    power?: number
    attribute?: string
    qtyPerBuy?: number
    maxQty?: number
    // Armor
    attribute1?: string
    attribute2?: string
    hp?: number
    mp?: number
    attachments?: number
}
export type Enemy = {
    id: string
    name: string
    hp: number
    exp: number
    bp: number
    mp: number
    type: string
    category: string
    vulnerable?: string
    notes?: string
}
// One row of the spawn_replay sheet: the enemies in one room during one trigger
export type Spawn = { name: string; qty: number }
export type Battle = { id: string; mode: string; trigger: string; area: string; enemies: Spawn[]; notes?: string }
// "type" is "general", "order" (a numbered step) or "achievement". Only achievements have a name
export type WalkthroughNote = { trigger: string; type: string; note: string; achievement?: string }

// One line per mode button. An item shows up in a mode when the mode's id is in its "modes" list in nodes.json
export const MODES: Mode[] = [
    { id: 'normal', name: 'Normal/Replay Mode' },
    { id: 'bounty', name: 'Bounty Mode' },
    { id: 'scavenger', name: 'Scavenger Mode' },
    { id: 'nightmare', name: 'Nightmare Mode' },
]

// Sorted by "order" (the map_display_order column), so the maps always show in that order
export const ZONES: Zone[] = [...zones].sort((a, b) => a.order - b.order)
export const TRIGGERS: Trigger[] = triggers
export const AREAS: Area[] = areas
export const NODES: MapNode[] = nodes
export const WALKTHROUGH: WalkthroughNote[] = walkthrough
export const ENEMIES: Enemy[] = enemies
export const BATTLES: Battle[] = spawns

// One list per sheet in the spreadsheet. The names on the left are the names of the sheets
const SHEETS: Record<string, Item[]> = { items, keyitems, ammo, weapons, armor, interests, enemies }

// Finds the details of an item on the map: "sheet" says which list to look in
export function findItem(node: MapNode) {
    return SHEETS[node.sheet].find((item) => item.name === node.item)
}

// Names that change when there is more than one. The other ammo names stay the same: "Buckshot x10"
const PLURALS: Record<string, string> = { Grenade: 'Grenades', 'R. Slug': 'R. Slugs' }

// The name as you see it on the page, with the quantity behind it: "Grenades x4"
export function displayName(node: MapNode) {
    if (!node.qty) return node.item
    return `${PLURALS[node.item] ?? node.item} x${node.qty}`
}

// All items at the same spot on the map as this one. In the Water Tank, three items share one icon
export function findSameSpot(node: MapNode, nodes: MapNode[]) {
    return nodes.filter((other) => other.area === node.area && other.x === node.x && other.y === node.y)
}

// Which picture an item gets: the icon_id column of its sheet.
// Telephones and storage boxes have no icon_id, so they go by name. Anything else without an icon_id gets the "?"
export function findIcon(node: MapNode) {
    if (node.item === 'Telephone') return 'telephone'
    if (node.item.startsWith('Storage Box')) return 'storage'
    return findItem(node)?.iconId ?? 'unknown'
}

// Can you enter this room during this trigger? "openIn" lists the triggers with a 1 in the area_unlocks sheet
export function isRoomOpen(room: Area, trigger: Trigger) {
    return room.openIn.includes(trigger.id)
}

// The battle in this room during this trigger, if there is one. A closed room never has one, because you can't get in
export function findBattle(room: Area, trigger: Trigger, mode: Mode) {
    if (!isRoomOpen(room, trigger)) return undefined
    return BATTLES.find((battle) => battle.area === room.id && battle.trigger === trigger.id && battle.mode === mode.id)
}

// Finds the details of an enemy in a battle
export function findEnemy(spawn: Spawn) {
    return ENEMIES.find((enemy) => enemy.name === spawn.name)
}

// The name with the quantity behind it: "Rat x3". Just the name when there is only one
export function enemyName({ name, qty }: Spawn) {
    return qty > 1 ? `${name} x${qty}` : name
}

// The maps of a trigger: every map with at least one open room. ZONES is already in the right order, and filter keeps that order
export function findMaps(trigger: Trigger) {
    return ZONES.filter((zone) => AREAS.some((room) => room.zone === zone.id && isRoomOpen(room, trigger)))
}

// Swaps codes in the text for names. Rooms: "[T07]" -> "Security Room".
// Everything else is [sheet|id]: "[enemies|boss01]" -> "Greater Stranger". Unknown codes become "???"
export function fillNames(text: string) {
    return text
        .replace(/\[(\w+)\|(\w+)\]/g, (_, sheet, id) => SHEETS[sheet]?.find((item) => item.id === id)?.name ?? '???')
        .replace(/\[(\w+)\]/g, (_, id) => AREAS.find((area) => area.id === id)?.name ?? '???')
}
