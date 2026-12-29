import { profile } from '../data/profile.js'

export default function ProfilePhoto() {
  const frame = 'aspect-square w-28 border border-line bg-panel md:w-44'

  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width="176"
        height="176"
        fetchPriority="high"
        className={`${frame} object-cover`}
      />
    )
  }

  return (
    <div className={`${frame} flex items-center justify-center`} aria-hidden="true">
      <span className="text-3xl font-medium tracking-tight text-muted md:text-4xl">{profile.initials}</span>
    </div>
  )
}
