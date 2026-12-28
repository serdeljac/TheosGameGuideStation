import { MODES, type Mode } from '../data'

// The row of mode buttons under the guide's menu
export default function ModeNav({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
    return (
        // Phones: two rows of two. From sm up: all four in one row
        <nav aria-label="Game mode" className="mx-auto -mt-4 mb-6 grid w-fit grid-cols-2 gap-1 rounded-xl bg-background/85 p-1 ring-1 ring-accent/60 sm:flex">
            {MODES.map((option) => (
                <button
                    key={option.id}
                    type="button"
                    aria-pressed={option.id === mode.id}
                    onClick={() => onChange(option)}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 sm:py-1.5 sm:text-sm ${
                        option.id === mode.id ? 'bg-accent text-on-accent' : 'text-soft hover:bg-accent/25 hover:text-white'
                    }`}
                >
                    {option.name}
                </button>
            ))}
        </nav>
    )
}
