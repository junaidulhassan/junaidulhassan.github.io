import Section from '../components/Section.jsx'
import TimelineItem from '../components/TimelineItem.jsx'
import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="space-y-9">
        {experience.map(({ role, organization, period, points }) => (
          <TimelineItem
            key={`${organization}-${period}`}
            title={role}
            subtitle={organization}
            period={period}
            points={points}
          />
        ))}
      </ol>
    </Section>
  )
}
