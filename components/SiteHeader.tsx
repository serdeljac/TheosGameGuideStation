import Image from 'next/image'
import Link from 'next/link'

const SOCIAL_LINKS = [
    { label: 'Facebook', url: 'https://www.facebook.com/', icon: '/icons/facebook.svg', color: 'bg-[#0866ff]' },
    { label: 'Discord', url: 'https://discord.com/', icon: '/icons/discord.svg', color: 'bg-[#5865f2]' },
    { label: 'RetroAchievements', url: 'https://retroachievements.org/', icon: '/icons/retroachievements.svg', color: 'bg-[#222222]' },
]

export default function SiteHeader() {
    return (
        // Outer bar: the background always fills the full width of the screen
        <header className="sticky top-0 z-10 bg-black px-4 py-2 text-white">
            {/* Inner container: the content stops growing at 1400px and stays centred */}
            <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-2 sm:flex-row sm:justify-between">
                <Link href="/" className="text-lg font-bold sm:text-xl">
                    {`Theo's GameGuide Station`}
                </Link>

                <nav className="flex items-center gap-2">
                    <Link href="/" className="flex h-8 items-center rounded bg-linear-to-r from-neon-purple to-neon-blue px-3 text-xs font-semibold text-white hover:brightness-125 sm:h-7 sm:text-sm">
                        All Games
                    </Link>

                    {SOCIAL_LINKS.map((social) => (
                        <a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={social.label}
                            className={`flex size-8 items-center justify-center rounded hover:brightness-125 sm:size-7 ${social.color}`}
                        >
                            <Image src={social.icon} alt={social.label} width={20} height={20} />
                        </a>
                    ))}
                </nav>
            </div>

            {/* Neon line along the bottom edge of the header */}
            <div className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-neon-purple to-neon-blue" />
        </header>
    )
}
