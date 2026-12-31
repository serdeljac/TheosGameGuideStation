import PuzzleTable from '../components/PuzzleTable'
import { PUZZLE_GROUPS } from '../data'

export default function PuzzlesPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-6">
            {PUZZLE_GROUPS.map((group) => (
                <PuzzleTable key={group.id} puzzles={group.puzzles} />
            ))}
        </div>
    )
}
