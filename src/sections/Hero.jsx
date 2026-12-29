import DownloadCV from '../components/DownloadCV.jsx'
import ProfilePhoto from '../components/ProfilePhoto.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="grid scroll-mt-20 gap-x-12 gap-y-6 py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:py-16"
    >
      <ProfilePhoto />
      <div className="min-w-0">
        <h1 id="home-heading" className="text-[2rem] font-semibold leading-tight tracking-tight sm:text-name">
          {profile.name}
        </h1>
        <p className="mt-1.5 text-balance text-muted sm:text-lg">{profile.title}</p>
        <div className="mt-6 space-y-4 text-[1.0625rem] leading-[1.7]">
          {profile.introduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          <DownloadCV />
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
