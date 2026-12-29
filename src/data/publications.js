// Publications and technical contributions.
//
// The list is empty on purpose: the site then shows `emptyMessage`.
// Add an entry only when the work exists, and choose the type that matches its
// real status. Entries are grouped by type and sorted by year, newest first.
//
// Template:
// {
//   type: 'preprint',            // 'published' | 'preprint' | 'ongoing' | 'report'
//   title: 'Paper title',
//   authors: ['Junaid Ul Hassan', 'Co-author Name'],
//   venue: 'Conference, journal or institution',
//   year: 2027,
//   abstract: 'Optional abstract.',
//   doi: '10.xxxx/xxxxx',        // identifier only, without https://doi.org/
//   arxiv: '2701.00000',         // identifier only
//   pdf: '/papers/file.pdf',     // file in public/papers/, or a full URL
//   code: 'https://github.com/...',
// }

export const publicationTypes = [
  { id: 'published', label: 'Published research' },
  { id: 'preprint', label: 'Preprints' },
  { id: 'ongoing', label: 'Ongoing research' },
  { id: 'report', label: 'Technical reports' },
]

export const emptyMessage = 'Research publications and technical contributions will be listed here.'

export const publications = []
