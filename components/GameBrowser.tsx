'use client'

import { useState } from 'react'
import { GAME_LIST } from '@/lib/games'
import GameCard from '@/components/GameCard'

// Every platform in GAME_LIST once (a Set drops duplicates), with "All" in front
const PLATFORMS = ['All', ...new Set(GAME_LIST.map((game) => game.platform))]

export default function GameBrowser() {
    const [search, setSearch] = useState('')
    const [platform, setPlatform] = useState('All')

    // Keep only the games that match both the search text and the chosen platform
    const visibleGames = GAME_LIST.filter((game) => {
        const matchesSearch = game.title.toLowerCase().includes(search.trim().toLowerCase())
        const matchesPlatform = platform === 'All' || game.platform === platform
        return matchesSearch && matchesPlatform
    })

    return (
        <div className="mx-auto max-w-[1400px]">
            {/* Search bar */}
            <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search a game..."
                aria-label="Search a game"
                className="mx-auto block w-full max-w-xl rounded-xl bg-background px-4 py-3 text-base text-white ring-1 ring-neon-purple outline-none placeholder:text-indigo-300 focus:ring-2 focus:ring-neon-blue"
            />

            {/* Platform buttons */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
                {PLATFORMS.map((name) => (
                    <button
                        key={name}
                        type="button"
                        onClick={() => setPlatform(name)}
                        aria-pressed={platform === name}
                        className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:brightness-125 ${
                            platform === name
                                ? 'bg-linear-to-r from-neon-purple to-neon-blue'
                                : 'bg-background ring-1 ring-neon-purple/60 ring-inset'
                        }`}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {/* Cards */}
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {visibleGames.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </div>

            {visibleGames.length === 0 && (
                <p className="text-center text-base text-indigo-200">No games found.</p>
            )}
        </div>
    )
}
