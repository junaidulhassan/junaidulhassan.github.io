// Label and value rows, used for project details, skills and contact information.
export default function DetailList({ rows, wide = false }) {
  const columns = wide ? 'sm:grid-cols-[14rem_minmax(0,1fr)]' : 'sm:grid-cols-[10.5rem_minmax(0,1fr)]'

  return (
    <dl className="space-y-3 sm:space-y-2">
      {rows.map(({ label, value }) => (
        <div key={label} className={`grid gap-x-6 ${columns}`}>
          <dt className="font-medium text-ink">{label}</dt>
          <dd className="min-w-0 break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
