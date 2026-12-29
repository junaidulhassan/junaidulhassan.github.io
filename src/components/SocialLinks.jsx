import { Mail } from 'lucide-react'
import { profile } from '../data/profile.js'

// lucide-react does not ship brand marks, so these two are inlined.
const GitHubMark = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
)

const LinkedInMark = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M14.8 0H1.2C.53 0 0 .52 0 1.16v13.68C0 15.48.53 16 1.18 16H14.8c.65 0 1.2-.52 1.2-1.16V1.16C16 .52 15.45 0 14.8 0ZM4.75 13.63H2.37V6h2.38v7.63ZM3.56 4.95a1.38 1.38 0 1 1 0-2.75 1.38 1.38 0 0 1 0 2.75Zm10.08 8.68h-2.37V9.92c0-.89-.02-2.03-1.24-2.03-1.23 0-1.42.97-1.42 1.96v3.78H6.24V6h2.27v1.04h.04c.31-.6 1.09-1.23 2.24-1.23 2.4 0 2.85 1.58 2.85 3.63v4.19Z" />
  </svg>
)

const links = [
  { label: 'Email', url: `mailto:${profile.email}`, icon: <Mail size={16} aria-hidden="true" /> },
  profile.github && { label: 'GitHub', url: profile.github, icon: <GitHubMark /> },
  profile.linkedin && { label: 'LinkedIn', url: profile.linkedin, icon: <LinkedInMark /> },
  profile.googleScholar && { label: 'Google Scholar', url: profile.googleScholar },
].filter(Boolean)

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
      {links.map(({ label, url, icon }) => (
        <li key={label}>
          <a href={url} className="inline-flex items-center gap-2 py-1 text-accent hover:text-accent-dark hover:underline hover:underline-offset-4">
            {icon}
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}
