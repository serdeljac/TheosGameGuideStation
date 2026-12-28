'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type GuideLink = { label: string; href: string }

// The menu at the top of a guide. Each game's layout.tsx sends in its own list of links
export default function GuideNav({ links }: { links: GuideLink[] }) {
    // The address of the page you're on, like "/parasite_eve_ii/walkthrough"
    const pathname = usePathname()

    return (
        <nav className="flex flex-wrap justify-center gap-2">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:brightness-125 ${
                        pathname === link.href
                            ? 'bg-linear-to-r from-accent to-accent-2 text-on-accent'
                            : 'bg-background ring-1 ring-accent/60 ring-inset'
                    }`}
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    )
}
