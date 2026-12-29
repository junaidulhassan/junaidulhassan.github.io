import Section from '../components/Section.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
