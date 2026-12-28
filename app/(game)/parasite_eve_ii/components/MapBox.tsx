import type { CSSProperties, ReactNode } from 'react'

type Props = {
    title: string
    icon?: ReactNode
    // Puts the title in the middle instead of on the left
    isCentered?: boolean
    // Where the box goes on the map
    style: CSSProperties
    className: string
    onClose: () => void
    children: ReactNode
}

// The frame of a box on the map: a title, a close button and whatever is put inside. Items and enemies both use it
export default function MapBox({ title, icon, isCentered, style, className, onClose, children }: Props) {
    return (
        <div
            role="dialog"
            aria-label={title}
            style={style}
            className={`absolute z-5 w-72 rounded-xl p-4 text-sm shadow-xl shadow-black/60 ring-2 ${className}`}
        >
            <div className={`relative flex items-center gap-2 ${isCentered ? 'justify-center px-6' : ''}`}>
                {icon}
                <h3 className={`text-lg font-bold ${isCentered ? 'text-center text-balance' : 'mr-auto'}`}>{title}</h3>
                <button type="button" aria-label="Close" onClick={onClose} className={`-m-2 cursor-pointer p-2 hover:text-soft ${isCentered ? 'absolute right-0' : ''}`}>
                    <svg viewBox="0 0 10 10" className="size-4 stroke-current stroke-2"><path d="m1 1 8 8M9 1 1 9" /></svg>
                </button>
            </div>

            {children}
        </div>
    )
}
