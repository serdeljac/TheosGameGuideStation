type Props = {
    lines: string[]
    // The point on the map that the label sits above, on the 4096 x 3554 grid
    x: number
    y: number
    // How many pixels higher than that point
    above?: number
}

// The small label that shows when the mouse is over an icon or a room
export default function MapLabel({ lines, x, y, above = 0 }: Props) {
    // The same point as a percentage, so it's right at every screen size
    const left = (x / 4096) * 100
    const bottom = 100 - (y / 3554) * 100
    // 50 = centred. Near the sides of the map the label moves inwards, so it never sticks out
    const shift = Math.max(Math.min(left * 2, 50), left * 2 - 100)

    return (
        <div
            aria-hidden
            style={{ left: `${left}%`, bottom: `calc(${bottom}% + ${above}px)`, translate: `-${shift}%` }}
            // pointer-events-none: the mouse ignores the label, so it never gets in the way of other icons
            className="pointer-events-none absolute z-6 w-max max-w-1/2 rounded-lg bg-background px-3 py-1.5 text-center text-sm font-semibold shadow-lg shadow-black/60 ring-2 ring-accent"
        >
            {lines.map((line, index) => (
                <p key={index}>{line}</p>
            ))}
        </div>
    )
}
