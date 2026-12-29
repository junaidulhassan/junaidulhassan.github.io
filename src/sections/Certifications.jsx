import Section from '../components/Section.jsx'
import { certifications } from '../data/achievements.js'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="space-y-4">
        {certifications.map(({ title, issuer, url }) => (
          <li key={title}>
            <p className="font-medium text-ink">
              {url ? (
                <a href={url} className="link">
                  {title}
                </a>
              ) : (
                title
              )}
            </p>
            <p className="text-[0.9375rem] text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
