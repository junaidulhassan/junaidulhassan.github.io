import { ArrowUpRight } from 'lucide-react'
import DetailList from './DetailList.jsx'
import ProcessFigure from './ProcessFigure.jsx'

export default function ProjectCard({ project, figureNumber }) {
  const { id, title, context, period, featured, description, figure, award, details, links } = project

  return (
    <article id={id} aria-labelledby={`${id}-title`}>
      <div className="flex flex-col gap-x-8 sm:flex-row sm:items-baseline sm:justify-between">
        <h3
          id={`${id}-title`}
          className={`font-semibold leading-snug tracking-tight ${featured ? 'text-xl' : 'text-[1.0625rem]'}`}
        >
          {title}
        </h3>
        <p className="shrink-0 text-sm tabular-nums text-muted">{period}</p>
      </div>
      {context && <p className="text-sm text-muted">{context}</p>}
      {award && <p className="mt-1 text-sm font-medium text-accent">{award}</p>}

      <p className="mt-3">{description}</p>

      {figure && <ProcessFigure number={figureNumber} {...figure} />}

      {details && (
        <div className="mt-5 text-[0.9375rem] leading-relaxed">
          <DetailList rows={details.map(({ label, items }) => ({ label, value: items.join('; ') }))} />
        </div>
      )}

      {links && (
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
          {links.map((link) => (
            <li key={link.url}>
              <a href={link.url} className="link inline-flex items-center gap-1">
                {link.label}
                <span className="sr-only">for {title}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
