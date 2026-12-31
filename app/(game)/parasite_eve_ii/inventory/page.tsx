import InventoryTable from '../components/InventoryTable'
import { AMMO, WEAPONS } from '../data'

export default function WeaponsAmmoPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-8 2xl:max-w-7xl">
            <InventoryTable
                title="Weapons"
                items={WEAPONS}
                columns={[
                    { label: 'Ammo', field: 'ammo' },
                    { label: 'Capacity', field: 'capacity', className: 'text-center' },
                    { label: 'Weight', field: 'weight', className: 'text-center' },
                    { label: 'Range', field: 'range', className: 'text-center' },
                    { label: 'Rate', field: 'rate', className: 'text-center' },
                    { label: 'R1', field: 'r1' },
                    { label: 'R2', field: 'r2' },
                    { label: 'BP Cost', field: 'bpCost', className: 'text-center' },
                    { label: 'BP Reward', field: 'bpReward', className: 'text-center' },
                ]}
            />
            <InventoryTable
                title="Ammo"
                items={AMMO}
                columns={[
                    { label: 'Caliber', field: 'caliber', className: 'text-center' },
                    { label: 'Power', field: 'power', className: 'text-center' },
                    { label: 'Capacity', field: 'capacity', className: 'text-center' },
                    { label: 'Attribute', field: 'attribute' },
                    { label: 'BP Cost', field: 'bpCost', className: 'text-center' },
                    { label: 'Qty per Buy', field: 'qtyPerBuy', className: 'text-center' },
                    { label: 'Max Qty', field: 'maxQty', className: 'text-center' },
                ]}
            />
        </div>
    )
}
