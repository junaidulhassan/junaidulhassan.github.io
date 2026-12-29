import Section from '../components/Section.jsx'
import { awards } from '../data/achievements.js'

export default function Achievements() {
  return (
    <Section id="awards" title="Awards and achievements">
      <ul className="space-y-5">
        {awards.map(({ title, year, note }) => (
          <li key={title}>
            <div className="flex items-baseline justify-between gap-8">
              <h3 className="font-semibold leading-snug">{title}</h3>
              <p className="shrink-0 text-sm tabular-nums text-muted">{year}</p>
            </div>
            {note && <p className="mt-1">{note}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
