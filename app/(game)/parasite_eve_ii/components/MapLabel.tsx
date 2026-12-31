type Props = {
    lines: string[]
    x: number
    y: number
    above?: number
}

export default function MapLabel({ lines, x, y, above = 0 }: Props) {
    const left = (x / 4096) * 100
    const bottom = 100 - (y / 3554) * 100
    const shift = Math.max(Math.min(left * 2, 50), left * 2 - 100)

    return (
        <div
            aria-hidden
            style={{ left: `${left}%`, bottom: `calc(${bottom}% + ${above}px)`, translate: `-${shift}%` }}
            className="pointer-events-none absolute z-6 w-max max-w-1/2 rounded-lg bg-background px-3 py-1.5 text-center text-sm font-semibold shadow-lg shadow-black/60 ring-2 ring-accent"
        >
            {lines.map((line, index) => (
                <p key={index}>{line}</p>
            ))}
        </div>
    )
}
