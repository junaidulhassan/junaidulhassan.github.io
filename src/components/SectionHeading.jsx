export default function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className="text-xl font-semibold leading-snug tracking-tight">
      {children}
    </h2>
  )
}
