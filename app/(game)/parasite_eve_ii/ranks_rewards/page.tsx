import BpRewardTable from '../components/BpRewardTable'
import RankTable from '../components/RankTable'
import { ARMOR, ITEMS, KEYITEMS, RANK_TIPS, WEAPONS } from '../data'

export default function RanksRewardsPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <section className="rounded-xl bg-background/85 ring-2 ring-accent/60">
                <h2 className="p-4 text-center text-2xl font-bold">Ranks/Rewards</h2>
                <RankTable />
            </section>

            <section className="rounded-xl bg-background/85 p-6 ring-2 ring-accent/60">
                <h2 className="mb-4 text-center text-2xl font-bold">Tips</h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {RANK_TIPS.map((group) => (
                        <div key={group.title}>
                            <h3 className="mb-2 font-bold text-soft">{group.title}</h3>
                            <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                                {group.notes.map((note) => (
                                    <li key={note}>{note}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <BpRewardTable title="Weapons" items={WEAPONS} />
                <BpRewardTable title="Armor" items={ARMOR} />
                <BpRewardTable title="Items" items={ITEMS} />
                <BpRewardTable title="Key Items" items={KEYITEMS} />
            </div>
        </div>
    )
}
