import SectionHeading from './SectionHeading.jsx'

// Shared page grid: heading in the margin column, content in the main column.
export default function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid gap-x-12 gap-y-6 border-t border-line py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:py-14"
    >
      <SectionHeading id={`${id}-heading`}>{title}</SectionHeading>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
