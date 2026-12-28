import { fillNames } from '../data'

// The colour of a name depends on the sheet it comes from. Every sheet that isn't in this list gets OTHER_COLOR
const COLORS: Record<string, string> = {
    enemies: 'text-red-500',
    interests: 'text-green-500',
    keyitems: 'text-green-500',
}
const OTHER_COLOR = 'text-blue-400'

// A note with the names in it filled in and coloured
export default function NoteText({ text }: { text: string }) {
    // Cuts the text around the codes: "Defeat [enemies|boss05]" -> "Defeat ", "[enemies|boss05]", "". So every second part is a code
    return text.split(/(\[\w+(?:\|\w+)?\])/).map((part, index) => {
        if (index % 2 === 0) return part

        // "[enemies|boss05]" -> "enemies"
        const sheet = part.slice(1).split('|')[0]
        return <span key={index} className={COLORS[sheet] ?? OTHER_COLOR}>{fillNames(part)}</span>
    })
}
