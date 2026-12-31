import { fillNames } from '../data'

const COLORS: Record<string, string> = {
    enemies: 'text-red-500',
    interests: 'text-green-500',
    keyitems: 'text-green-500',
}
const OTHER_COLOR = 'text-blue-400'

export default function NoteText({ text }: { text: string }) {
    return text.split(/(\[\w+(?:\|\w+)?\])/).map((part, index) => {
        if (index % 2 === 0) return part

        const sheet = part.slice(1).split('|')[0]
        return <span key={index} className={COLORS[sheet] ?? OTHER_COLOR}>{fillNames(part)}</span>
    })
}
