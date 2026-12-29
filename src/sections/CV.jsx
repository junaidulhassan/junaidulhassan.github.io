import DownloadCV from '../components/DownloadCV.jsx'
import Section from '../components/Section.jsx'
import { profile } from '../data/profile.js'

export default function CV() {
  const { file, preview, label, format } = profile.cv

  return (
    <Section id="cv" title="Curriculum vitae">
      <div className="flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-start">
        <a href={file} className="w-44 shrink-0 border border-line bg-white hover:border-accent">
          <img
            src={preview}
            alt="First page of the CV. Opens the PDF."
            width="520"
            height="736"
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </a>
        <div>
          <h3 className="font-semibold">
            {label}, {profile.name}
          </h3>
          <p className="text-[0.9375rem] text-muted">{format}</p>
          <p className="mt-3">
            Education, professional experience, projects, technical skills, certifications and awards.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DownloadCV />
            <a href={file} className="link text-[0.9375rem]">
              View in browser
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
