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
import peAbilities from './pe_abilities.json'
import ranks from './ranks.json'
import puzzles from './puzzles.json'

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
export type Item = {
    id: string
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
export type Spawn = { name: string; qty: number }
export type Battle = { id: string; mode: string; trigger: string; area: string; enemies: Spawn[]; notes?: string }
export type WalkthroughNote = { trigger: string; type: string; note: string; achievement?: string }

export type PeLevel = {
    level: number
    description: string
    mpCost: number
    atpLoss: number
    unlockCost: number
    power: number | string
    mpIncrease: number
}
export type PeAbility = { id: string; iconId: string; type: string; name: string; notes?: string; levels: PeLevel[] }
export type Rank = { rank: string; expFrom: number; expTo?: number; items: string[] }
export type TipGroup = { title: string; notes: string[] }
export type Puzzle = { location: string; solution: string; reward: string; image?: string }
export type PuzzleGroup = { id: number; puzzles: Puzzle[] }

export const MODES: Mode[] = [
    { id: 'normal', name: 'Normal/Replay Mode' },
    { id: 'bounty', name: 'Bounty Mode' },
    { id: 'scavenger', name: 'Scavenger Mode' },
    { id: 'nightmare', name: 'Nightmare Mode' },
]

export const ZONES: Zone[] = [...zones].sort((a, b) => a.order - b.order)
export const TRIGGERS: Trigger[] = triggers
export const AREAS: Area[] = areas
export const NODES: MapNode[] = nodes
export const WALKTHROUGH: WalkthroughNote[] = walkthrough
export const WEAPONS: Item[] = weapons
export const AMMO: Item[] = ammo
export const ARMOR: Item[] = armor
export const ITEMS: Item[] = items
export const KEYITEMS: Item[] = keyitems
export const ENEMIES: Enemy[] = enemies
export const BATTLES: Battle[] = spawns
export const PE_ABILITIES: PeAbility[] = peAbilities
export const RANKS: Rank[] = ranks.ranks
export const RANK_TIPS: TipGroup[] = ranks.tips
export const PUZZLE_GROUPS: PuzzleGroup[] = puzzles

const SHEETS: Record<string, Item[]> = { items, keyitems, ammo, weapons, armor, interests, enemies, pe_abilities: peAbilities }

export function findItem(node: MapNode) {
    return SHEETS[node.sheet].find((item) => item.name === node.item)
}

export function findItemById(id: string) {
    return [...WEAPONS, ...AMMO, ...ARMOR, ...ITEMS, ...KEYITEMS].find((item) => item.id === id)
}

const PLURALS: Record<string, string> = { Grenade: 'Grenades', 'R. Slug': 'R. Slugs' }

export function displayName(node: MapNode) {
    if (!node.qty) return node.item
    return `${PLURALS[node.item] ?? node.item} x${node.qty}`
}

export function findSameSpot(node: MapNode, nodes: MapNode[]) {
    return nodes.filter((other) => other.area === node.area && other.x === node.x && other.y === node.y)
}

export function findIcon(node: MapNode) {
    if (node.item === 'Telephone') return 'telephone'
    if (node.item.startsWith('Storage Box')) return 'storage'
    return findItem(node)?.iconId ?? 'unknown'
}

export function isRoomOpen(room: Area, trigger: Trigger) {
    return room.openIn.includes(trigger.id)
}

export function findBattle(room: Area, trigger: Trigger, mode: Mode) {
    if (!isRoomOpen(room, trigger)) return undefined
    return BATTLES.find((battle) => battle.area === room.id && battle.trigger === trigger.id && battle.mode === mode.id)
}

export function findEnemy(spawn: Spawn) {
    return ENEMIES.find((enemy) => enemy.name === spawn.name)
}

export function enemyName({ name, qty }: Spawn) {
    return qty > 1 ? `${name} x${qty}` : name
}

export function findMaps(trigger: Trigger) {
    return ZONES.filter((zone) => AREAS.some((room) => room.zone === zone.id && isRoomOpen(room, trigger)))
}

export function fillNames(text: string) {
    return text
        .replace(/\[(\w+)\|(\w+)\]/g, (_, sheet, id) => SHEETS[sheet]?.find((item) => item.id === id)?.name ?? '???')
        .replace(/\[(\w+)\]/g, (_, id) => AREAS.find((area) => area.id === id)?.name ?? '???')
}
