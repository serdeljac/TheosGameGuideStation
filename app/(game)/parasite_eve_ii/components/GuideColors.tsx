'use client'

// The colours of this guide, taken from the title on the cover of the game.
// They replace the ones with the same name in globals.css, also in the header and the footer
const COLORS = `
:root {
    --background: #0b0908; /* the black letters */
    --accent: #64977b; /* the green brush strokes */
    --accent-2: #bee5cd; /* the pale green where the strokes fade */
    --on-accent: #0b0908; /* black on green, like the title */
    --soft: #bee5cd; /* quiet text, like labels */
}

/* What you see for a moment before the background picture is loaded */
body {
    background: var(--background);
}
`

// Next.js keeps a page you leave in memory, hidden. So the colours are switched off when you leave the guide,
// and on again when you come back. Without this, the home page would turn green too
function switchColors(style: HTMLStyleElement) {
    style.media = ''
    return () => {
        style.media = 'not all'
    }
}

export default function GuideColors() {
    return <style ref={switchColors}>{COLORS}</style>
}
