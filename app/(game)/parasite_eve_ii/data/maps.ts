import type { StaticImageData } from 'next/image'
import zone1 from '../assets/maps/zone1_background.jpg'
import zone2 from '../assets/maps/zone2_background.jpg'
import zone3 from '../assets/maps/zone3_background.jpg'
import zone4 from '../assets/maps/zone4_background.jpg'
import zone5 from '../assets/maps/zone5_background.jpg'
import zone6 from '../assets/maps/zone6_background.jpg'
import zone7 from '../assets/maps/zone7_background.jpg'
import zone8 from '../assets/maps/zone8_background.jpg'
import zone9 from '../assets/maps/zone9_background.jpg'
import zone10 from '../assets/maps/zone10_background.jpg'
import zone11 from '../assets/maps/zone11_background.jpg'
import zone12 from '../assets/maps/zone12_background.jpg'
import zone13 from '../assets/maps/zone13_background.jpg'
import zone14 from '../assets/maps/zone14_background.jpg'
import zone15 from '../assets/maps/zone15_background.jpg'
import zone16 from '../assets/maps/zone16_background.jpg'

// Which picture belongs to which zone. Add a line here for each new map
export const MAPS: Record<string, StaticImageData> = {
    zone01: zone1,
    zone02: zone2,
    zone03: zone3,
    zone04: zone4,
    zone05: zone5,
    zone06: zone6,
    zone07: zone7,
    zone08: zone8,
    zone09: zone9,
    zone10: zone10,
    zone11: zone11,
    zone12: zone12,
    zone13: zone13,
    zone14: zone14,
    zone15: zone15,
    zone16: zone16,
}
