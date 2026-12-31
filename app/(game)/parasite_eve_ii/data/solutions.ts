import type { StaticImageData } from 'next/image'

const files = import.meta.glob<StaticImageData>('../assets/solutions/*.{jpg,jpeg,png,webp,gif}', { eager: true, import: 'default' })

export const SOLUTIONS: Record<string, StaticImageData> = {}

for (const path in files) {
    const name = path.replace(/^.*\//, '').replace(/\.\w+$/, '')
    SOLUTIONS[name] = files[path]
}
