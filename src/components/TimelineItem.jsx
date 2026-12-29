// A dated entry, used for professional experience and education.
export default function TimelineItem({ title, subtitle, period, note, points }) {
  return (
    <li>
      <div className="flex flex-col gap-x-8 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight">{title}</h3>
        <p className="shrink-0 text-sm tabular-nums text-muted">{period}</p>
      </div>
      <p>{subtitle}</p>
      {note && <p className="text-muted">{note}</p>}
      {points && (
        <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-[#9aa1a9]">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </li>
  )
}
