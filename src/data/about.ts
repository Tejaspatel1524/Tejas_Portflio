export interface JourneyStep {
  index: string
  title: string
  description: string
}

export interface InterestItem {
  id: string
  index: string
  title: string
  description: string
}

export const aboutContent = {
  eyebrow: 'About',
  heading: 'A little about me',
  lead:
    'I am Tejas Jigarkumar Patel, a third-year B.Tech Computer Engineering student focused on AI engineering and software development.',
  body:
    'I enjoy turning concepts into structured, maintainable applications — combining frontend clarity, backend reliability, and practical experimentation with modern and local AI workflows.',
  journey: [
    {
      index: '01',
      title: 'Python Programming',
      description:
        'Using Python as a foundation for problem-solving, automation, scripting, and backend application development.',
    },
    {
      index: '02',
      title: 'Frontend Development',
      description:
        'Building responsive, accessible web interfaces with React, TypeScript, Vite, and Tailwind CSS using reusable components.',
    },
    {
      index: '03',
      title: 'Backend Development & APIs',
      description:
        'Structuring server-side logic and REST APIs with FastAPI, Node.js, and Express.js to connect interfaces with application workflows.',
    },
    {
      index: '04',
      title: 'Database Fundamentals',
      description:
        'Working with relational and document data models across PostgreSQL, Firebase / Firestore, and MongoDB fundamentals.',
    },
    {
      index: '05',
      title: 'AI Experimentation & Local LLMs',
      description:
        'Exploring local LLM integration with Ollama, model-provider adapter workflows, and OCR-supported document processing.',
    },
    {
      index: '06',
      title: 'Software Engineering & System Design',
      description:
        'Applying clean folder architecture, separation of concerns, type safety, and version control to keep projects maintainable.',
    },
  ] satisfies JourneyStep[],
  interests: [
    {
      id: 'ai-llms',
      index: '01',
      title: 'Artificial Intelligence & LLMs',
      description: 'Practical local and hosted model workflows for real-world tasks.',
    },
    {
      id: 'ai-assisted-swe',
      index: '02',
      title: 'AI-Assisted Software Engineering',
      description: 'Developer tooling and structured workflows that support engineering productivity.',
    },
    {
      id: 'backend',
      index: '03',
      title: 'Backend Development',
      description: 'Clean API design, data validation, and dependable server-side structure.',
    },
    {
      id: 'full-stack',
      index: '04',
      title: 'Full-Stack Application Development',
      description: 'End-to-end delivery connecting responsive interfaces with backend services.',
    },
    {
      id: 'databases',
      index: '05',
      title: 'Database Systems',
      description: 'Thoughtful schema design and querying for reliable application state.',
    },
    {
      id: 'architecture',
      index: '06',
      title: 'Software Architecture',
      description: 'Modular component design and clear boundaries that scale cleanly.',
    },
  ] satisfies InterestItem[],
  beyond: {
    eyebrow: 'Beyond Engineering',
    title: 'Part-Time Photography & Visual Storytelling',
    paragraphs: [
      'Outside of code, I spend time working in part-time photography and visual storytelling. Looking through a lens keeps my approach to digital products grounded in how people actually perceive space, contrast, and hierarchy.',
      'Photography practices the same habits I value in engineering: intentional composition, creative problem-solving within constraints, and careful attention to small details.',
    ],
  },
} as const
