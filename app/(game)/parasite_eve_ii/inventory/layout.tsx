import SubNav from '../components/SubNav'

const PAGES = [
    { label: 'Weapons/Ammo', href: '/parasite_eve_ii/inventory' },
    { label: 'Armor', href: '/parasite_eve_ii/inventory/armor' },
    { label: 'Items', href: '/parasite_eve_ii/inventory/items' },
    { label: 'Key Items', href: '/parasite_eve_ii/inventory/keyitems' },
]

export default function InventoryLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubNav links={PAGES} />
            {children}
        </>
    )
}
