import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navigation, profile } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

const sectionIds = navigation.map((item) => item.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = () => setOpen(false)

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-[66rem] items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-semibold tracking-tight text-ink hover:text-accent">
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6 text-sm">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className="block border-b border-transparent py-1 text-muted transition-colors hover:text-ink aria-[current=true]:border-accent aria-[current=true]:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center text-ink lg:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <AnimatePresence>
            {open && (
              <m.nav
                id="mobile-menu"
                aria-label="Main"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-y border-line bg-paper lg:hidden"
              >
                <ul className="mx-auto max-w-[66rem] px-5 py-2 sm:px-8">
                  {navigation.map(({ id, label }) => (
                    <li key={id} className="border-b border-line last:border-b-0">
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? 'true' : undefined}
                        className="block py-3 text-body aria-[current=true]:font-medium aria-[current=true]:text-accent"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </m.nav>
            )}
          </AnimatePresence>
        </LazyMotion>
      </MotionConfig>
    </header>
  )
}
