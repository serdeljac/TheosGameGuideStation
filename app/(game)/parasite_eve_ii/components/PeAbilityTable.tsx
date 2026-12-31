import Image from 'next/image'
import { PE_ABILITIES } from '../data'
import { ICONS } from '../data/icons'
import NoteText from './NoteText'
import '../style.css'

const NUMBER = 'px-2 text-left xl:whitespace-nowrap'
const FIRST_COLUMN = 'py-3 pr-3 pl-4 max-lg:sticky max-lg:left-0 max-lg:z-1 max-lg:bg-background'

const ELEMENTS = [
    { id: 'fire', name: 'Fire', color: 'text-orange-400' },
    { id: 'water', name: 'Water', color: 'text-indigo-300' },
    { id: 'wind', name: 'Wind', color: 'text-green-400' },
    { id: 'earth', name: 'Earth', color: 'text-amber-200' },
]

export default function PeAbilityTable() {
    return (
        <table className="w-full text-left max-lg:min-w-5xl">
            <thead className="sticky top-11 z-2 bg-background text-sm text-soft">
                <tr>
                    <th className={FIRST_COLUMN}>Ability</th>
                    <th className="px-2 text-center">Level</th>
                    <th className="px-2">Description</th>
                    <th className={NUMBER}>MP Cost</th>
                    <th className={NUMBER}>ATP Loss</th>
                    <th className={NUMBER}>MP Bonus</th>
                    <th className={NUMBER}>Unlock Cost</th>
                    <th className={NUMBER}>Power</th>
                    <th className="pr-4 pl-6">Notes</th>
                </tr>
            </thead>

            {ELEMENTS.map((element) =>
                PE_ABILITIES.filter((ability) => ability.type === element.id).map((ability) => (
                    <tbody key={ability.id} className="peAbility">
                        {ability.levels.map((level, index) => {
                            const isFirst = index === 0
                            const rowSpan = ability.levels.length

                            return (
                                <tr key={level.level} className={`tableRow-${ability.type} ${level.level} border-t ${isFirst ? 'border-accent/60' : 'border-accent/20'}`}>
                                    {isFirst && (
                                        <th rowSpan={rowSpan} className={FIRST_COLUMN}>
                                            <div className="flex items-center gap-3 max-xl:flex-col max-xl:gap-1 max-xl:text-sm">
                                                <Image src={ICONS[ability.iconId]} alt="" unoptimized className="max-w-none shrink-0" />
                                                {ability.name}
                                            </div>
                                        </th>
                                    )}
                                    <td className="px-2 text-center">Lv.{level.level}</td>
                                    <td className="px-2 py-2.5">{level.description}</td>
                                    <td className={NUMBER}>
                                        <div className="tableCell-number mpatp">
                                            {level.mpCost}
                                        </div>
                                    </td>
                                    <td className={NUMBER}>
                                        <div className="tableCell-number mpatp">
                                            {level.atpLoss}
                                        </div>
                                    </td>
                                    <td className={NUMBER}>
                                        <div className="tableCell-number mpatp">
                                            +{level.mpIncrease}
                                        </div>
                                    </td>
                                    <td className={NUMBER}>
                                        <div className="tableCell-number unlock">
                                            {level.unlockCost.toLocaleString('en-US')}
                                        </div>
                                    </td>
                                    <td className={NUMBER}>
                                        <div className="tableCell-number power">
                                            {level.power}
                                        </div>
                                    </td>
                                    
                                    {isFirst && (
                                        <td rowSpan={rowSpan} className="w-1/4 py-3 pr-4 pl-6">
                                            {ability.notes && <NoteText text={ability.notes} />}.
                                        </td>
                                    )}
                                </tr>
                            )
                        })}
                    </tbody>
                )),
            )}
        </table>
    )
}
