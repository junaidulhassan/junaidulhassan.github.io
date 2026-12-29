import DetailList from '../components/DetailList.jsx'
import Section from '../components/Section.jsx'
import { profile } from '../data/profile.js'

const externalLink = (url) => (
  <a href={url} className="link">
    {url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
  </a>
)

const rows = [
  {
    label: 'Email',
    value: (
      <a href={`mailto:${profile.email}`} className="link">
        {profile.email}
      </a>
    ),
  },
  profile.github && { label: 'GitHub', value: externalLink(profile.github) },
  profile.linkedin && { label: 'LinkedIn', value: externalLink(profile.linkedin) },
  profile.googleScholar && { label: 'Google Scholar', value: externalLink(profile.googleScholar) },
  { label: 'Location', value: profile.location },
].filter(Boolean)

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="mb-6">{profile.contactNote}</p>
      <DetailList rows={rows} />
    </Section>
  )
}
