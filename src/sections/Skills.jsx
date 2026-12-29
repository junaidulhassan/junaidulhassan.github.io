import DetailList from '../components/DetailList.jsx'
import Section from '../components/Section.jsx'
import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <DetailList wide rows={skills.map(({ category, items }) => ({ label: category, value: items.join(', ') }))} />
    </Section>
  )
}
