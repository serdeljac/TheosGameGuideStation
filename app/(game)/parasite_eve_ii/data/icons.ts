import type { StaticImageData } from 'next/image'
import armor from '../assets/icons/armor.jpg'
import baton from '../assets/icons/baton.jpg'
import grenade from '../assets/icons/grenade.jpg'
import grenadeAmmo from '../assets/icons/grenade_ammo.jpg'
import handgun from '../assets/icons/handgun.jpg'
import handgunAmmo from '../assets/icons/handgun_ammo.jpg'
import handgunAttach from '../assets/icons/handgun_attach.jpg'
import hypervelocity from '../assets/icons/hypervelocity.jpg'
import keyitem from '../assets/icons/keyitem.jpg'
import pill from '../assets/icons/pill.jpg'
import revolver from '../assets/icons/revolver.jpg'
import revolverAmmo from '../assets/icons/revolver_ammo.jpg'
import rifle from '../assets/icons/rifle.jpg'
import rifleAmmo from '../assets/icons/rifle_ammo.jpg'
import rifleAttach from '../assets/icons/rifle_attach.jpg'
import shotgun from '../assets/icons/shotgun.jpg'
import shotgunAmmo from '../assets/icons/shotgun_ammo.jpg'
import storage from '../assets/icons/storage.jpg'
import telephone from '../assets/icons/telephone.jpg'
import tool from '../assets/icons/tool.jpg'
import unknown from '../assets/icons/unknown.jpg'

// Which picture belongs to which icon_id from the spreadsheet. Add a line here for each new icon
export const ICONS: Record<string, StaticImageData> = {
    armor,
    baton,
    grenade,
    grenade_ammo: grenadeAmmo,
    handgun,
    handgun_ammo: handgunAmmo,
    handgun_attach: handgunAttach,
    hypervelocity,
    keyitem,
    pill,
    revolver,
    revolver_ammo: revolverAmmo,
    rifle,
    rifle_ammo: rifleAmmo,
    rifle_attach: rifleAttach,
    shotgun,
    shotgun_ammo: shotgunAmmo,
    storage,
    telephone,
    tool,
    unknown,
}
