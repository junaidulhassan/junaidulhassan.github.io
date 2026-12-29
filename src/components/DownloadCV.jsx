import { Download } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function DownloadCV() {
  return (
    <a href={profile.cv.file} download className="button">
      <Download size={16} aria-hidden="true" />
      Download CV
    </a>
  )
}
