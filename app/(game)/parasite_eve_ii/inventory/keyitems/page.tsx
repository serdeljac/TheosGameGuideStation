import InventoryTable from '../../components/InventoryTable'
import { KEYITEMS } from '../../data'

export default function KeyItemsPage() {
    return (
        <div className="mx-auto max-w-5xl 2xl:max-w-7xl">
            <InventoryTable
                title="Key Items"
                items={KEYITEMS}
                columns={[
                    { label: 'Location', field: 'location' },
                    { label: 'Used', field: 'usage' },
                    { label: 'BP Reward', field: 'bpReward', className: 'text-center' },
                ]}
            />
        </div>
    )
}
