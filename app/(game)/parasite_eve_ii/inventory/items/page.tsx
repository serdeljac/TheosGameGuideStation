import InventoryTable from '../../components/InventoryTable'
import { ITEMS } from '../../data'

export default function ItemsPage() {
    return (
        <div className="mx-auto max-w-5xl 2xl:max-w-7xl">
            <InventoryTable
                title="Items"
                items={ITEMS}
                columns={[
                    { label: 'Attach', field: 'attach' },
                    { label: 'Consume', field: 'consume' },
                    { label: 'BP Cost', field: 'bpCost', className: 'text-center' },
                    { label: 'BP Reward', field: 'bpReward', className: 'text-center' },
                ]}
            />
        </div>
    )
}
