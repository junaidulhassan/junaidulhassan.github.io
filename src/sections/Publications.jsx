import PublicationItem from '../components/PublicationItem.jsx'
import Section from '../components/Section.jsx'
import { emptyMessage, publications, publicationTypes } from '../data/publications.js'

const groups = publicationTypes
  .map((type) => ({
    ...type,
    entries: publications
      .filter((publication) => publication.type === type.id)
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
  }))
  .filter((group) => group.entries.length > 0)

export default function Publications() {
  return (
    <Section id="publications" title="Publications">
      {groups.length === 0 ? (
        <p className="text-muted">{emptyMessage}</p>
      ) : (
        <div className="space-y-10">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-lg font-semibold tracking-tight">{group.label}</h3>
              <ul className="mt-4 space-y-7">
                {group.entries.map((publication) => (
                  <PublicationItem key={publication.title} publication={publication} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}
