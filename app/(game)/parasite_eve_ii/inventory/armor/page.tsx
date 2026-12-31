import InventoryTable from '../../components/InventoryTable'
import { ARMOR } from '../../data'

export default function ArmorPage() {
    return (
        <div className="mx-auto max-w-5xl 2xl:max-w-7xl">
            <InventoryTable
                title="Armor"
                items={ARMOR}
                columns={[
                    { label: 'Attribute 1', field: 'attribute1' },
                    { label: 'Attribute 2', field: 'attribute2' },
                    { label: 'HP', field: 'hp', className: 'text-center' },
                    { label: 'MP', field: 'mp', className: 'text-center' },
                    { label: 'Attachments', field: 'attachments', className: 'text-center' },
                    { label: 'BP Cost', field: 'bpCost', className: 'text-center' },
                    { label: 'BP Reward', field: 'bpReward', className: 'text-center' },
                ]}
            />
        </div>
    )
}
