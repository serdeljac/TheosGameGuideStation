import { WALKTHROUGH, type Trigger } from '../data'
import NoteText from './NoteText'

const HEADING = 'mt-6 mb-3 text-center text-xl'

// The notes for one trigger: first the steps in order, then the tips, then the special text in red, then the achievements you can get
export default function WalkthroughNotes({ trigger }: { trigger: Trigger }) {
    const notes = WALKTHROUGH.filter((row) => row.trigger === trigger.id)
    const tips = notes.filter((row) => row.type === 'general')
    const steps = notes.filter((row) => row.type === 'order')
    const specials = notes.filter((row) => row.type === 'special')
    const achievements = notes.filter((row) => row.type === 'achievement')

    if (notes.length === 0) {
        return <p className="mt-6 text-center text-soft">No notes for this trigger yet.</p>
    }

    return (
        <>
            {steps.length > 0 && (
                <>
                    <h3 className={HEADING}>Guide</h3>
                    <ol className="list-decimal space-y-2 pl-6 text-base marker:font-bold marker:text-accent">
                        {steps.map((row) => (
                            <li key={row.note}><NoteText text={row.note} /></li>
                        ))}
                    </ol>
                </>
            )}

            {tips.length > 0 && (
                <>
                    <h3 className={HEADING}>Notes</h3>
                    <ul className="list-disc space-y-2 pl-5 text-base marker:text-accent">
                        {tips.map((row) => (
                            <li key={row.note}><NoteText text={row.note} /></li>
                        ))}
                    </ul>
                </>
            )}

            {specials.map((row) => (
                <p key={row.note} className="mt-6 text-center text-xl font-bold text-[#ff1f1f]">
                    <NoteText text={row.note} />
                </p>
            ))}

            {achievements.length > 0 && (
                <>
                    <h3 className={HEADING}>Achievements</h3>
                    <ul className="space-y-2">
                        {achievements.map((row) => (
                            <li key={row.achievement} className="flex gap-3 rounded-lg bg-accent/15 p-3 ring-1 ring-accent/60">
                                {/* Trophy */}
                                <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-6 shrink-0 fill-accent-2">
                                    <path fillRule="evenodd" d="M6 2h12v2h3v4a4 4 0 0 1-4 4 6 6 0 0 1-4 2.9V18h4v3H7v-3h4v-3.1A6 6 0 0 1 7 12a4 4 0 0 1-4-4V4h3zM5 6v2a2 2 0 0 0 1 1.7V6zm13 0v3.7A2 2 0 0 0 19 8V6z" />
                                </svg>
                                <div>
                                    <p className="font-bold">{row.achievement}</p>
                                    <p className="text-sm text-soft"><NoteText text={row.note} /></p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </>
    )
}
