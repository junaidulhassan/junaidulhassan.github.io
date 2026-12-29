import ProjectCard from '../components/ProjectCard.jsx'
import Section from '../components/Section.jsx'
import { projects } from '../data/projects.js'

const withFigures = projects.filter((project) => project.figure)

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects">
      <div className="divide-y divide-line">
        {projects.map((project) => (
          <div key={project.id} className="py-10 first:pt-0 last:pb-0">
            <ProjectCard project={project} figureNumber={withFigures.indexOf(project) + 1} />
          </div>
        ))}
      </div>
    </Section>
  )
}
