import { data } from '../data/portfolio'
import { roleId } from './Experience'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Months since year 0, so that dates can be subtracted. */
function toMonth(text: string) {
  if (text === 'Present') {
    const now = new Date()
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [month, year] = text.split(' ')
  return Number(year) * 12 + MONTHS.indexOf(month)
}

const roles = data.experience
  .map(exp => {
    const [from, to] = exp.duration.split(' – ')
    return {
      id: roleId(exp.company),
      company: exp.company,
      duration: exp.duration,
      telkomsel: exp.project.includes('MyTelkomsel'),
      start: toMonth(from),
      end: toMonth(to) + 1, // the last month is worked in full
    }
  })
  .sort((a, b) => a.start - b.start)

const first = Math.min(...roles.map(r => r.start))
const last = Math.max(...roles.map(r => r.end))
const percent = (month: number) => `${((month - first) / (last - first)) * 100}%`

const years: number[] = []
for (let y = Math.ceil(first / 12); y * 12 < last; y++) years.push(y)

export default function CareerTimeline() {
  return (
    <div className="mt-12">
      <p className="flex items-center gap-2 text-mint-light">
        <span aria-hidden="true" className="h-3 w-6 shrink-0 bg-sun" />
        Roles that included MyTelkomsel
      </p>
      <div className="relative mt-5">
        <div aria-hidden="true" className="absolute inset-0 sm:left-52">
          {years.map(y => (
            <span
              key={y}
              className="absolute inset-y-0 border-l border-pine-line"
              style={{ left: percent(y * 12) }}
            />
          ))}
        </div>
        <ol className="relative">
          {roles.map((r, i) => (
            <li key={r.id}>
              <a
                href={`#${r.id}`}
                aria-label={`${r.company}, ${r.duration}${r.telkomsel ? ', MyTelkomsel' : ''}`}
                className="group block py-1.5 sm:flex sm:h-11 sm:items-center sm:py-0"
              >
                <span className="block text-sm group-hover:underline sm:w-52 sm:shrink-0 sm:pr-4 sm:text-base">
                  {r.company}
                </span>
                <span className="relative mt-1 block h-5 sm:mt-0 sm:flex-1">
                  <span
                    className={`timeline-bar absolute inset-y-0 ${r.telkomsel ? 'bg-sun' : 'bg-mint'} group-hover:bg-white`}
                    style={{
                      left: percent(r.start),
                      width: `${((r.end - r.start) / (last - first)) * 100}%`,
                      animationDelay: `${i * 60}ms`,
                    }}
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true" className="relative mt-2 h-5 text-sm text-mint-light sm:ml-52">
        {years.map(y => (
          <span key={y} className="absolute pl-1" style={{ left: percent(y * 12) }}>
            <span className="sm:hidden">’{String(y).slice(2)}</span>
            <span className="hidden sm:inline">{y}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
