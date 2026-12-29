import Section from '../components/Section.jsx'
import TimelineItem from '../components/TimelineItem.jsx'
import { education } from '../data/education.js'
import { profile } from '../data/profile.js'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-9">
        {education.map(({ degree, institution, period, grade }) => (
          <TimelineItem key={degree} title={degree} subtitle={institution} period={period} note={grade} />
        ))}
      </ol>
      <p className="mt-6">
        <span className="font-medium text-ink">Languages: </span>
        {profile.languages.map(({ name, level }) => `${name} (${level})`).join(', ')}
      </p>
    </Section>
  )
}
