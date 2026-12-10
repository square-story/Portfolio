export type Project = {
  name: string
  description: string
  link: string
  repoLink?: string
  id: string
  slug: string
  techStack: string[]
  featured: boolean
  thumbnail: string
  category: "Web App" | "Mobile App" | "Tool" | "Other"
}

export type CaseStudySection = {
  id: string
  title: string
  summary: string
  details: string[]
}

export type ProjectCaseStudy = {
  eyebrow: string
  role: string
  overview: string
  problem: string
  approach: string
  evidence: { label: string; href: string }[]
  sections: CaseStudySection[]
  outcome: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Blipko',
    description:
      'A conversational budget tracker on Telegram. Track expenses by text or voice in English, Hindi, and Malayalam; review spending, budgets, and savings goals on the web dashboard.',
    link: 'https://blipko.lol/',
    repoLink: 'https://github.com/square-story/blipko',
    id: 'project1',
    slug: 'blipko',
    techStack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Next.js', 'React', 'Telegram Bot API', 'OpenAI', 'Gemini', 'Sarvam AI', 'Vitest', 'Playwright'],
    featured: true,
    thumbnail: '/Blipko/thumbnail.png',
    category: 'Tool'
  },
  {
    name: 'Inspecto',
    description:
      'A vehicle inspection platform for finding inspectors, booking and paying for inspections, receiving real-time updates, and downloading PDF reports.',
    link: 'https://inspecto-flax.vercel.app/',
    repoLink: 'https://github.com/square-story/Inspecto',
    id: 'project2',
    slug: 'inspecto',
    techStack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Socket.io', 'Stripe'],
    featured: true,
    thumbnail: '/Inspecto/thumbnail.png',
    category: 'Web App'
  },
]

export const CASE_STUDIES: Record<string, ProjectCaseStudy> = {
  blipko: {
    eyebrow: 'Conversational budget tracker',
    role: 'Solo developer — product design, deployment, and ongoing maintenance',
    overview: 'I build and maintain a Telegram bot for tracking expenses through text and voice messages in English, Hindi, and Malayalam. It categorizes spending, tracks budgets and savings goals, and provides a web dashboard for reviewing transactions.',
    problem: 'Recording every purchase in a form is easy to put off. I wanted people to capture spending as it happens, in everyday language, without opening a separate budgeting app.',
    approach: 'I designed and built the bot, message-processing backend, database, and web dashboard. I maintain the product from conversational input through transaction storage and budget reporting.',
    sections: [
      {
        id: 'calculations',
        title: 'Keeping financial calculations in code',
        summary: 'AI interprets messages; application code calculates budgets.',
        details: [
          'I use AI to interpret messages and answer questions, while application code performs budget calculations. The assistant retrieves financial information through defined tools and asks for confirmation before making changes.',
          'This keeps arithmetic predictable and changes reviewable, at the cost of implementing and maintaining explicit tools for the assistant.',
        ],
      },
      {
        id: 'fallback',
        title: 'Model fallback',
        summary: 'A failed parser can fall back without inventing a transaction.',
        details: [
          'I use Gemini as the primary parser and OpenAI as the fallback. Provider errors, timeouts, and invalid structured responses trigger the secondary parser.',
          'Each provider call has a timeout. If both fail, the parser returns an unknown intent with zero confidence so the bot can ask the user to try again.',
          'The extra provider improves resilience but adds an integration to maintain and can increase response time when the primary fails.',
        ],
      },
      {
        id: 'voice',
        title: 'Multilingual voice input',
        summary: 'Voice notes feed the same expense-processing workflow as text.',
        details: [
          'I integrate Sarvam AI transcription so users can speak instead of typing. The resulting text goes through the expense parser, including informal English, Hindi, and Malayalam input.',
          'This reduces the effort of logging a purchase, while adding transcription latency and another place where input can be misunderstood.',
        ],
      },
      {
        id: 'telegram',
        title: 'Moving from WhatsApp to Telegram',
        summary: 'I chose Telegram to keep messaging costs manageable as a solo developer.',
        details: [
          'Blipko started on WhatsApp, but its messaging costs were more than I could afford as a solo developer. I moved to Telegram so I could continue building and maintaining the product.',
          'The tradeoff is asking users to use Telegram for chat input. If the product gains traction and paid usage can support the costs, I plan to add more messaging connectors, including WhatsApp. Those connectors are future work.',
        ],
      },
    ],
    outcome: 'The shipped product records text and voice expenses, categorizes spending, tracks budgets and savings goals, and supports transaction review in a web dashboard. I continue to maintain it. The source includes Vitest unit tests and Playwright API tests; the links below show the implementation and test coverage.',
    evidence: [
      { label: 'Parser fallback and tests', href: 'https://github.com/square-story/blipko/tree/main/src/data/ai' },
      { label: 'API tests', href: 'https://github.com/square-story/blipko/blob/main/tests/api.spec.ts' },
      { label: 'Telegram migration notes', href: 'https://github.com/square-story/blipko/blob/main/web/content/changelog/2026-05-08-telegram.mdx' },
    ],
  },
  inspecto: {
    eyebrow: 'Vehicle inspection platform',
    role: 'Developer — role-based access, real-time communication, and PDF reports',
    overview: 'I built a web application for finding vehicle inspectors, booking inspections, making payments, and receiving progress updates. My work includes role-based access, real-time communication, and downloadable PDF inspection reports.',
    problem: 'Arranging a vehicle inspection means coordinating an owner, an inspector, a booking, and a report. I built Inspecto to bring these steps together so people can follow an inspection through to its result.',
    approach: 'I built separate workflows for vehicle owners, inspectors, and administrators, along with booking, payment, communication, and report functionality.',
    sections: [
      {
        id: 'access',
        title: 'Role-based access',
        summary: 'Different roles need different access to the same inspection.',
        details: [
          'I built role-based access for owners, inspectors, and administrators so each can use the workflows relevant to them.',
          'Separate role workflows make the product easier to use, while adding permission paths to maintain as features change.',
        ],
      },
      {
        id: 'communication',
        title: 'Real-time communication',
        summary: 'Socket.io connects the booking flow to live communication.',
        details: [
          'I used Socket.io for real-time communication and progress updates, alongside the Node.js and Express backend.',
          'Live communication avoids repeated manual refreshes, while adding connection handling alongside regular HTTP requests.',
        ],
      },
      {
        id: 'reports',
        title: 'Payments and portable reports',
        summary: 'A completed inspection produces a result users can keep.',
        details: [
          'I integrated Stripe payments and built downloadable PDF inspection reports so the workflow covers both booking and the final deliverable.',
          'PDFs give users a portable report, while requiring a document layout to maintain alongside the web interface.',
        ],
      },
    ],
    outcome: 'The completed application brings inspector discovery, booking, payments, progress updates, and downloadable inspection reports into one workflow. The screenshot, live project, and source code provide evidence of the implementation.',
    evidence: [
      { label: 'Backend implementation', href: 'https://github.com/square-story/Inspecto/tree/master/backend/src' },
      { label: 'Frontend implementation', href: 'https://github.com/square-story/Inspecto/tree/master/frontend/src' },
    ],
  },
}
