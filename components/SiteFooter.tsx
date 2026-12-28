export default function SiteFooter() {
    return (
        // Outer bar: the background always fills the full width of the screen
        <footer className="relative bg-black px-4 py-6 text-white">
            {/* Coloured line along the top edge of the footer */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-accent to-accent-2" />

            {/* Inner container: same 1400px limit as the header */}
            <div className="mx-auto flex max-w-[1400px] flex-col gap-2 text-center">
                <p>
                    {`© Theo's GameGuide Station 2026 — Complete 100% walkthroughs with respect to RetroAchievements.org.`}
                </p>
                <p className="text-xs text-neutral-400">
                    Game names, images and trademarks may belong to their respective owners. Others are created by the site owner. <br/>
                    Site Built using Next.JS, React and assisted with Claude Code. Data originated from various sources including site owner.
                </p>
            </div>
        </footer>
    )
}
