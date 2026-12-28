import Image from 'next/image'
import GuideColors from '@/app/(game)/parasite_eve_ii/components/GuideColors'
import GuideNav from '@/app/(game)/parasite_eve_ii/components/GuideNav'
import background from './assets/pe2background.jpg'

// One line per page. The end of each href is the folder name
const PAGES = [
    { label: 'Info', href: '/parasite_eve_ii' },
    { label: 'Walkthrough', href: '/parasite_eve_ii/walkthrough' },
    { label: 'Ranks/Modes', href: '/parasite_eve_ii/ranks_modes' },
    { label: 'Side Quests', href: '/parasite_eve_ii/side_quests' },
    { label: 'Items', href: '/parasite_eve_ii/items' },
    { label: 'PE Abilities', href: '/parasite_eve_ii/pe_abilities' },
]

export default function ParasiteEveIILayout({ children }: { children: React.ReactNode }) {
    return (
        // The guide uses nearly the whole width of the page: only 2.5% stays free on each side
        <div className="px-4 py-8 sm:py-12 lg:px-[2.5%]">
            {/* Invisible: the colours for this guide */}
            <GuideColors />

            {/* Background: fills the screen, stays still while scrolling, and sits behind everything (-z-10) */}
            <div className="fixed inset-0 -z-10">
                {/* object-[...] picks the part to show: the sketch on small screens, the character on large ones (lg) */}
                <Image
                    src={background}
                    alt=""
                    fill
                    preload
                    sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
                    className="object-cover object-[25%_top] lg:object-[86%_top]"
                />
                {/* Dark layer over the image so the text stays readable. Higher number = darker */}
                <div className="absolute inset-0 bg-background/60" />
            </div>

            <h1 className="mb-6 text-center text-4xl font-extrabold sm:text-6xl">
                <span className="bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent drop-shadow-[0_0_20px_var(--accent)]">
                    Parasite Eve II
                </span>
            </h1>

            <GuideNav links={PAGES} />

            {/* The page you're on goes here */}
            <div className="mt-8">{children}</div>
        </div>
    )
}
