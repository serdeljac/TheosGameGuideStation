import Image from 'next/image'
import type { Puzzle } from '../data'
import { SOLUTIONS } from '../data/solutions'
import NoteText from './NoteText'

const CELL = 'w-1/3 px-4 py-3 max-md:block max-md:w-full max-md:py-1'

export default function PuzzleTable({ puzzles }: { puzzles: Puzzle[] }) {
    return (
        <div className="rounded-xl bg-background/85 ring-2 ring-accent/60">
            <table className="w-full table-fixed text-left max-2xl:text-sm max-md:block">
                <tbody className="divide-y divide-accent/60 max-md:block">
                    {puzzles.map((puzzle) => (
                        <tr key={puzzle.location + puzzle.solution + puzzle.image} className="max-md:block max-md:py-2">
                            <th className={CELL}>{puzzle.location}</th>
                            <td className={CELL}>{puzzle.solution}</td>
                            <td className={CELL}><NoteText text={puzzle.reward} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex flex-wrap justify-center gap-4 border-t border-accent/60 p-4 empty:hidden">
                {puzzles.map(({ image, location }) => image && SOLUTIONS[image] && (
                    <Image
                        key={image}
                        src={SOLUTIONS[image]}
                        alt={`Solution for ${location}`}
                        sizes="(min-width: 768px) 420px, 100vw"
                        className="h-auto max-w-full rounded-lg md:max-w-[calc(33.333%-0.75rem)]"
                    />
                ))}
            </div>
        </div>
    )
}
