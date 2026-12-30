import type { Project } from '@/types/portfolio'

/**
 * Verified project catalog shared across Home, Projects, and Project Detail pages.
 * Repository and deployment URLs are intentionally omitted until provided.
 * Scope stages strictly distinguish implemented work from experiments and proposals.
 */
export const projects: Project[] = [
  {
    slug: 'ghost',
    index: '01',
    title: 'GHOST',
    subtitle: 'AI-Assisted Development Tool',
    status: 'Developing',
    summary:
      'A browser-based AI-assisted development tool using a model-provider adapter architecture supporting deterministic, hosted and local AI workflows.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Ollama'],
    focusLabel: 'Technical Focus',
    focusAreas: [
      'Model-provider abstraction.',
      'Local and hosted AI integration.',
      'Structured AI planning.',
      'Development workflow automation.',
    ],
    caseStudy: {
      overview:
        'GHOST is an in-development, browser-based AI-assisted development workspace combining a React/TypeScript frontend with a Python/FastAPI backend. It is designed around a model-provider adapter architecture so deterministic, hosted, and local AI workflows can share a single orchestration layer.',
      problemAndPurpose:
        'AI-assisted coding tools often lock workflows to a single hosted model provider, making local experimentation or deterministic testing difficult. GHOST explores a decoupled provider interface to keep planning and execution predictable across different model backends.',
      architecture: [
        {
          label: 'Browser Workspace UI',
          detail: 'React and TypeScript interface for viewing files, task state, and controlled workflow output.',
          stage: 'Implemented',
        },
        {
          label: 'Backend & Provider Adapter Layer',
          detail: 'Python and FastAPI structure separating workflow orchestration from deterministic, hosted, and local model providers.',
          stage: 'Implemented',
        },
        {
          label: 'Local LLM Experimentation (Ollama)',
          detail: 'Experimenting with local inference via Ollama using Qwen 2.5 Coder 3B for offline-capable development workflows.',
          stage: 'Experimental',
        },
        {
          label: 'Structured-Plan Validation & Reliability Testing',
          detail: 'Testing structured plan output validation and fallback behavior across provider runs.',
          stage: 'Experimental',
        },
        {
          label: 'Expanded Workflow Automation',
          detail: 'Broader automated end-to-end engineering workflows remain under active development.',
          stage: 'Proposed',
        },
      ],
      engineeringDecisions: [
        'Model-provider adapter abstraction to support deterministic, hosted, and local backends without rewriting core workflow logic.',
        'Separating React/TypeScript presentation from Python/FastAPI orchestration for clearer boundaries and local testing.',
        'Validating structured plans explicitly rather than assuming raw model output is safe to execute.',
      ],
      challengesAndLimitations: [
        'Active development — local LLM reliability varies with smaller models such as Qwen 2.5 Coder 3B.',
        'Structured-plan validation and workflow automation are still undergoing reliability testing.',
        'Local Ollama execution requires a running local daemon and sufficient hardware resources.',
        'No public repository or live deployment URL is attached yet.',
      ],
    },
    image: '/images/ghost-workspace.webp',
    imageAlt: 'GHOST browser-based AI-assisted development workspace screenshot',
    featured: true,
  },
  {
    slug: 'farm-copilot',
    index: '02',
    title: 'Farm-Copilot',
    subtitle: 'Corporate Website',
    status: 'Deployed',
    summary:
      'A corporate agriculture-focused website developed using React and TypeScript, with reusable components, responsive layouts and deployment preparation.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    focusLabel: 'Engineering Focus',
    focusAreas: [
      'Reusable component architecture in React and TypeScript.',
      'Responsive layouts across desktop and mobile viewports.',
      'Production build and deployment preparation with Vite and Tailwind CSS.',
    ],
    caseStudy: {
      overview:
        'Farm-Copilot is a deployed corporate website focused on agriculture, built with React, TypeScript, Vite, and Tailwind CSS. The project emphasizes maintainable component structure, routed pages, and production deployment readiness.',
      problemAndPurpose:
        'A corporate platform needs a clear, structured web presence that communicates capabilities cleanly across desktop and mobile devices while staying easy to update and maintain.',
      architecture: [
        {
          label: 'Component-Driven Frontend',
          detail: 'Reusable React and TypeScript components structured across routed corporate website pages.',
          stage: 'Implemented',
        },
        {
          label: 'Responsive Styling & Accessibility',
          detail: 'Tailwind CSS layouts tuned for responsive viewing alongside accessibility and SEO improvements.',
          stage: 'Implemented',
        },
        {
          label: 'Build & Vercel Deployment Preparation',
          detail: 'Configured with Vite production builds and prepared for deployment on Vercel.',
          stage: 'Implemented',
        },
      ],
      engineeringDecisions: [
        'Using Vite with React and TypeScript for fast development feedback and type-safe component props.',
        'Adopting reusable components and routed pages to keep multi-section corporate content consistent.',
        'Prioritizing semantic markup, responsive styling, accessibility, and SEO basics prior to deployment.',
      ],
      challengesAndLimitations: [
        'Public live URL and repository links are intentionally omitted until verified for linking from this portfolio.',
        'No business outcomes, user statistics, or performance benchmarks are reported.',
      ],
    },
    image: '/images/farm-copilot.webp',
    imageAlt: 'Farm-Copilot corporate agriculture website screenshot',
    featured: true,
  },
  {
    slug: 'sentinelai',
    index: '03',
    title: 'SentinelAI / CrimeGPT',
    subtitle: 'Cybercrime Investigation Prototype',
    status: 'Prototype',
    summary:
      'An AI-assisted cybercrime investigation prototype with a React/TypeScript frontend and Python/FastAPI backend structure. Planned workflows include evidence ingestion, OCR-supported processing, case management and entity relationships.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'OCR'],
    liveUrl: 'https://crime-gpt-seven.vercel.app/',
    focusLabel: 'Planned Workflows',
    focusAreas: [
      'Evidence ingestion.',
      'OCR-supported processing.',
      'Case management.',
      'Entity relationships.',
    ],
    caseStudy: {
      overview:
        'SentinelAI / CrimeGPT is an early-stage cybercrime investigation-oriented prototype pairing a React/TypeScript frontend with a Python/FastAPI backend scaffold and PaddleOCR integration. It explores how structured software and OCR could support investigation workflows.',
      problemAndPurpose:
        'Digital investigation materials often arrive across unstructured documents and screenshots. The prototype explores a unified structure for organizing cases, extracting text via OCR, and mapping related entities.',
      architecture: [
        {
          label: 'Frontend Application',
          detail: 'React and TypeScript frontend structure representing the investigation interface concept.',
          stage: 'Implemented',
        },
        {
          label: 'Backend API Scaffold',
          detail: 'Python and FastAPI backend scaffold establishing service boundaries for future API endpoints.',
          stage: 'Implemented',
        },
        {
          label: 'PaddleOCR Integration',
          detail: 'Initial PaddleOCR integration for extracting text from document/image inputs.',
          stage: 'Experimental',
        },
        {
          label: 'Evidence Ingestion Workflow',
          detail: 'Proposed pipeline for uploading, cataloging, and normalizing investigation evidence.',
          stage: 'Proposed',
        },
        {
          label: 'Case Management & Entity Relationships',
          detail: 'Proposed case tracking views and relationship mapping across linked entities and records.',
          stage: 'Proposed',
        },
      ],
      engineeringDecisions: [
        'Separating the React/TypeScript frontend from the Python/FastAPI backend so OCR and future AI processing can run in Python.',
        'Scoping PaddleOCR early to evaluate text extraction from unstructured evidence before building full case workflows.',
        'Explicitly distinguishing prototype scaffolding from proposed production workflows to keep documentation accurate.',
      ],
      challengesAndLimitations: [
        'Prototype stage — evidence ingestion, full OCR pipelines, case management, and entity relationship graphs are proposed, not implemented.',
        'The accompanying project image is a concept visual illustrating intended workflows, not a live application screenshot.',
        'No public repository URL is available.',
      ],
    },
    image: '/images/sentinelai-concept.webp',
    imageAlt: 'SentinelAI / CrimeGPT concept visual illustrating planned investigation workflow',
    imageCaption: 'Concept visual',
    imageNote:
      'Concept visual illustrating planned workflows — not a verified live application screenshot.',
    featured: true,
  },
]

export const featuredProjects: Project[] = projects.filter((project) => project.featured)
