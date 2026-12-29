import Section from '../components/Section.jsx'
import { projects } from '../data/projects.js'
import { researchInterests } from '../data/research.js'

const projectsById = new Map(projects.map((project) => [project.id, project]))

export default function Research() {
  return (
    <Section id="research" title="Research interests">
      <div className="divide-y divide-line">
        {researchInterests.map(({ title, topics, relatedProjects }) => (
          <div key={title} className="grid gap-x-8 gap-y-3 py-7 first:pt-0 last:pb-0 sm:grid-cols-[15rem_minmax(0,1fr)]">
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{title}</h3>
            <div>
              <ul className="space-y-1">
                {topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <RelatedProjects ids={relatedProjects} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function RelatedProjects({ ids }) {
  const related = ids.map((id) => projectsById.get(id)).filter(Boolean)
  if (related.length === 0) return null

  return (
    <p className="mt-3 text-[0.9375rem] text-muted">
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
