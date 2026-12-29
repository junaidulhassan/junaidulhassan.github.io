import { profile } from '../data/profile.js'

export default function PublicationItem({ publication }) {
  const { title, authors, venue, year, abstract, doi, arxiv, pdf, code } = publication

  const links = [
    doi && { label: 'DOI', url: `https://doi.org/${doi}` },
    arxiv && { label: 'arXiv', url: `https://arxiv.org/abs/${arxiv}` },
    pdf && { label: 'PDF', url: pdf },
    code && { label: 'Code', url: code },
  ].filter(Boolean)

  return (
    <li>
      <h4 className="font-semibold leading-snug">{title}</h4>
      <p className="mt-1 text-[0.9375rem]">
        {authors.map((author, index) => (
          <span key={author}>
            {index > 0 && ', '}
            <span className={author === profile.name ? 'font-medium text-ink' : undefined}>{author}</span>
          </span>
        ))}
      </p>
      <p className="text-[0.9375rem] text-muted">{[venue, year].filter(Boolean).join(', ')}</p>
      {abstract && (
        <details className="mt-2 text-[0.9375rem]">
          <summary className="cursor-pointer text-accent">Abstract</summary>
          <p className="mt-2 border-l border-line pl-4">{abstract}</p>
        </details>
      )}
      {links.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-x-5 text-[0.9375rem]">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.url} className="link">
                {link.label}
                <span className="sr-only"> for {title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
