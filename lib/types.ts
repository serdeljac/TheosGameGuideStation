// The shape of one game in GAME_LIST (lib/games.ts)
export type Game = {
    id: string
    title: string
    slug: string // must match the folder name in app/(game)
    genre: string[] // a list of text
    year: string
    platform: string
    developer: string
    retroachievements: boolean // true or false
    image: string // file name in public/covers, without .webp
    updated: string
    description: string
}
