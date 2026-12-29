// Personal details, links and site-wide metadata.
// vite.config.js also reads this file to fill in the page <head> at build time.

export const profile = {
  name: 'Junaid Ul Hassan',
  initials: 'JH',
  title: 'Software Engineer (ML/AI)\u00a0| AI Research Enthusiast',
  jobTitle: 'Software Engineer (ML/AI)',
  location: 'Pakistan',
  email: 'junaidulhassan029@gmail.com',

  // Profile links. Set a value to null to hide that link everywhere on the site.
  github: 'https://github.com/junaidulhassan',
  linkedin: 'https://www.linkedin.com/in/junaid-ull-hassan/',
  googleScholar: null, // e.g. 'https://scholar.google.com/citations?user=...'

  // Square photo in public/images/. Set to null to show a neutral placeholder.
  photo: '/images/profile.jpg',

  cv: {
    file: '/cv/Junaid_Ul_Hassan_CV_Acad.pdf',
    preview: '/images/cv-preview.jpg',
    label: 'Academic CV',
    format: 'PDF, 2 pages',
  },

  introduction: [
    'I am a software engineer specializing in machine learning and artificial intelligence, with practical experience developing agentic AI systems, retrieval-augmented generation pipelines and intelligent automation applications.',
    'My research interests lie in trustworthy and reliable AI, particularly improving the reliability of large language models, evaluating agentic systems and developing knowledge-grounded AI applications.',
  ],

  about: [
    "I graduated with a Bachelor's degree in Software Engineering from the National University of Modern Languages (NUML), Islamabad, with a CGPA of 3.41/4.00.",
    'My professional experience includes developing AI-powered applications, multi-agent systems, intelligent automation software and machine learning solutions. I have worked on systems involving retrieval-augmented generation, LLM integration, agentic workflows, model evaluation, information retrieval and predictive modelling.',
    'Through practical engineering experience, I have become particularly interested in understanding the limitations of AI systems and improving their reliability in real-world applications.',
    'I am interested in pursuing research in trustworthy AI, LLM evaluation, hallucination detection, uncertainty estimation and reliable agentic systems.',
  ],

  contactNote:
    'I would be glad to hear from researchers and prospective supervisors working on trustworthy AI, LLM evaluation or agentic systems. Email is the best way to reach me.',

  languages: [
    { name: 'Urdu', level: 'Native' },
    { name: 'English', level: 'B2' },
    { name: 'German', level: 'A1' },
  ],
}

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Research', id: 'research' },
  { label: 'Projects', id: 'projects' },
  { label: 'Publications', id: 'publications' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'CV', id: 'cv' },
  { label: 'Contact', id: 'contact' },
]

export const site = {
  url: 'https://junaidulhassan.github.io/',
  title: 'Junaid Ul Hassan | Machine Learning and Trustworthy AI',
  description:
    'Junaid Ul Hassan is a Software Engineer specializing in Machine Learning and AI, with research interests in trustworthy AI, large language models, retrieval-augmented generation and agentic systems.',
  image: 'https://junaidulhassan.github.io/images/og-image.png',
}
