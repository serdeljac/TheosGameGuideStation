import type { ReactNode } from 'react'

type Props = {
    title: string
    icon?: ReactNode
    isCentered?: boolean
    className: string
    onClose: () => void
    children: ReactNode
}

export default function InfoBox({ title, icon, isCentered, className, onClose, children }: Props) {
    return (
        <div className={`h-full rounded-xl p-5 ring-2 ${className}`}>
            <div className={`relative flex items-center gap-2 ${isCentered ? 'justify-center px-6' : ''}`}>
                {icon}
                <h2 className={`text-xl font-bold ${isCentered ? 'text-center text-balance' : 'mr-auto'}`}>{title}</h2>
                <button type="button" aria-label="Close" onClick={onClose} className={`-m-2 cursor-pointer p-2 hover:text-soft ${isCentered ? 'absolute right-0' : ''}`}>
                    <svg viewBox="0 0 10 10" className="size-4 stroke-current stroke-2"><path d="m1 1 8 8M9 1 1 9" /></svg>
                </button>
            </div>

            {children}
        </div>
    )
}
