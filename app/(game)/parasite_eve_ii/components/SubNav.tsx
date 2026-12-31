'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type SubLink = { label: string; href: string }

export default function SubNav({ links }: { links: SubLink[] }) {
    const pathname = usePathname()

    return (
        <nav className="mx-auto -mt-4 mb-6 grid w-fit grid-cols-2 gap-1 rounded-xl bg-background/85 p-1 ring-1 ring-accent/60 sm:flex">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2 text-center text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 sm:py-1.5 sm:text-sm ${
                        pathname === link.href ? 'bg-accent text-on-accent' : 'text-soft hover:bg-accent/25 hover:text-white'
                    }`}
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    )
}
