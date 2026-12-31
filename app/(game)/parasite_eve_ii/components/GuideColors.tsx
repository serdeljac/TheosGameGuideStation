'use client'

const COLORS = `
:root {
    --background: #0b0908;
    --accent: #64977b;
    --accent-2: #bee5cd;
    --on-accent: #0b0908;
    --soft: #bee5cd;
}

body {
    background: var(--background);
}
`

function switchColors(style: HTMLStyleElement) {
    style.media = ''
    return () => {
        style.media = 'not all'
    }
}

export default function GuideColors() {
    return <style ref={switchColors}>{COLORS}</style>
}
