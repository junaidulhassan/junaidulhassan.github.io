import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[66rem] px-5 sm:px-8">
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" className="link no-print">
          Back to top
        </a>
      </div>
    </footer>
  )
}
