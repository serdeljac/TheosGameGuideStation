import Image from 'next/image'
import Link from 'next/link'
import type { Game } from '@/lib/types'

export default function GameCard({ game }: { game: Game }) {
    // image: "pe2cover" in games.ts -> public/covers/pe2cover.webp
    const cover = `/covers/${game.image}.webp`

    return (
        // Outer box: a neon gradient. Its 2px of padding (p-0.5) is what you see as the border
        <Link
            href={`/${game.slug}`}
            className="group rounded-2xl bg-linear-to-br from-neon-purple to-neon-blue p-0.5 transition hover:-translate-y-1 hover:shadow-[0_0_32px] hover:shadow-neon-purple/70"
        >
            {/* Inner box: the dark card itself */}
            <div className="flex h-full flex-col overflow-hidden rounded-[14px] bg-background text-foreground">
                {/* Top half: blurred cover behind, sharp cover in front, title at the bottom */}
                <div className="relative h-80 overflow-hidden">
                    <Image src={cover} alt="" fill sizes="100px" className="scale-125 object-cover opacity-50 blur-2xl" />

                    <div className="absolute inset-x-4 top-4 bottom-16">
                        <Image
                            src={cover}
                            alt={`${game.title} cover`}
                            fill
                            sizes="240px"
                            className="object-contain transition group-hover:scale-105"
                        />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent px-4 pt-8 pb-3">
                        <h2 className="text-center text-2xl font-extrabold uppercase">{game.title}</h2>
                    </div>
                </div>

                {/* Bottom half: date, genre line, description, button */}
                <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="self-start rounded-md border border-neon-blue bg-neon-blue/20 px-2 py-1 text-xs font-bold uppercase">
                        Updated {game.updated}
                    </span>

                    <p className="text-xs font-semibold tracking-widest text-purple-300 uppercase">
                        {game.genre.join(' · ')} · {game.platform}, {game.year}
                    </p>

                    <div className="h-0.5 bg-linear-to-r from-neon-purple to-neon-blue" />

                    <p className="text-base text-indigo-200">{game.description}</p>

                    <span className="mt-auto rounded-lg bg-linear-to-r from-neon-purple to-neon-blue py-3 text-center text-sm font-semibold tracking-widest text-white uppercase transition group-hover:brightness-125">
                        View guide →
                    </span>
                </div>
            </div>
        </Link>
    )
}
