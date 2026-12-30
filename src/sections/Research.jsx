import Section from '../components/Section.jsx'
import { projects } from '../data/projects.js'
import { researchInterests } from '../data/research.js'

const projectsById = new Map(projects.map((project) => [project.id, project]))

// Hairline grid: the container colour shows through the 1px gaps. The first
// interest spans the full width, so an odd number of entries fills every cell.
export default function Research() {
  const leadSpans = researchInterests.length % 2 === 1

  return (
    <Section id="research" title="Research interests">
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {researchInterests.map(({ title, topics, relatedProjects }, index) => {
          const wide = leadSpans && index === 0
          return (
            <li key={title} className={`flex flex-col bg-paper p-5 sm:p-6 ${wide ? 'sm:col-span-2' : ''}`}>
              <h3 className="text-lg font-semibold leading-snug tracking-tight">{title}</h3>
              <ul className={`mb-4 mt-3 space-y-1 ${wide ? 'gap-x-12 sm:columns-2' : ''}`}>
                {topics.map((topic) => (
                  <li key={topic} className="break-inside-avoid">
                    {topic}
                  </li>
                ))}
              </ul>
              <RelatedProjects ids={relatedProjects} />
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function RelatedProjects({ ids }) {
  const related = ids.map((id) => projectsById.get(id)).filter(Boolean)
  if (related.length === 0) return null

  return (
    <p className="mt-auto text-[0.9375rem] text-muted">
      Related work:{' '}
      {related.map((project, index) => (
        <span key={project.id}>
          {index > 0 && ', '}
          <a href={`#${project.id}`} className="link">
            {project.shortTitle ?? project.title}
          </a>
        </span>
      ))}
    </p>
  )
}
