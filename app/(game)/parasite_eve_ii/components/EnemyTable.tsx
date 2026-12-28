import { fillNames, type Enemy } from '../data'

const NUMBER = 'px-2 text-right whitespace-nowrap'

// An enemy with how many of them there are
type Row = Enemy & { qty: number }

// For one of them, and between brackets for all of them together: 12 (240)
function OneAndAll({ value, qty }: { value: number; qty: number }) {
    return (
        <td className={NUMBER}>
            {value.toLocaleString('en-US')} <span className="text-soft">({(value * qty).toLocaleString('en-US')})</span>
        </td>
    )
}

// The enemies in the list it gets, one row for each, with a row for the totals at the bottom
export default function EnemyTable({ enemies }: { enemies: Row[] }) {
    // Adds up one number for all enemies: the number of each enemy times how many there are
    const addUp = (stat: 'exp' | 'bp' | 'mp') => enemies.reduce((sum, enemy) => sum + enemy[stat] * enemy.qty, 0).toLocaleString('en-US')

    return (
        // max-sm: on phones the table is wider than the screen, so you can swipe it sideways
        <table className="w-full text-left max-sm:min-w-2xl">
            {/* The column names stay in view while you scroll, right below the header of the site */}
            <thead className="sticky top-11 z-1 bg-background text-sm text-soft">
                <tr>
                    <th className="py-3 pl-4">Enemy</th>
                    <th className={NUMBER}>Qty</th>
                    <th className="px-2">Type</th>
                    <th className={NUMBER}>HP</th>
                    <th className={NUMBER}>EXP</th>
                    <th className={NUMBER}>BP</th>
                    <th className={NUMBER}>MP</th>
                    <th className="pr-4 pl-2">Vulnerable</th>
                </tr>
            </thead>

            <tbody>
                {enemies.map((enemy) => (
                    <tr key={enemy.id} className="border-t border-accent/60">
                        <td className="py-1.5 pl-4">
                            {enemy.name}
                            {enemy.notes && <p className="text-xs text-soft">{fillNames(enemy.notes)}</p>}
                        </td>
                        <td className={NUMBER}>{enemy.qty}</td>
                        <td className="px-2 text-xs uppercase">
                            {enemy.type} {enemy.category === 'Boss' && 'boss'}
                        </td>
                        <td className={NUMBER}>{enemy.hp.toLocaleString('en-US')}</td>
                        <OneAndAll value={enemy.exp} qty={enemy.qty} />
                        <OneAndAll value={enemy.bp} qty={enemy.qty} />
                        <OneAndAll value={enemy.mp} qty={enemy.qty} />
                        <td className="pr-4 pl-2">{enemy.vulnerable ?? '-'}</td>
                    </tr>
                ))}
            </tbody>

            <tfoot className="border-t-2 border-accent font-bold">
                <tr>
                    <td className="py-3 pl-4">Total</td>
                    <td className={NUMBER}>{enemies.reduce((sum, enemy) => sum + enemy.qty, 0)}</td>
                    {/* Type and HP have no total */}
                    <td colSpan={2} />
                    <td className={NUMBER}>{addUp('exp')}</td>
                    <td className={NUMBER}>{addUp('bp')}</td>
                    <td className={NUMBER}>{addUp('mp')}</td>
                    <td />
                </tr>
            </tfoot>
        </table>
    )
}
