import { useEffect, useState } from 'react'

const HEADER_OFFSET = 120

// Returns the id of the last listed section whose top has passed the header.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const { scrollHeight, clientHeight } = document.documentElement
      const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2
      if (atBottom) {
        setActive(ids[ids.length - 1])
        return
      }
      const passed = ids.filter((id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= HEADER_OFFSET
      })
      setActive(passed[passed.length - 1] ?? ids[0])
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
