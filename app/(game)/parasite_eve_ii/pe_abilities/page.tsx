import PeAbilityTable from '../components/PeAbilityTable'

export default function PEAbilitiesPage() {
    return (
        <section className="rounded-xl bg-background/85 ring-2 ring-accent/60 max-lg:overflow-x-auto">
            <h2 className="sticky left-0 p-4 text-center text-2xl font-bold">PE Abilities</h2>
            <PeAbilityTable />
        </section>
    )
}
