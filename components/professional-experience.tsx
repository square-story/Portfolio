import Image from 'next/image'

const STACK = [
  ['TypeScript', 'typescript.svg'],
  ['Node.js', 'nodejs.svg'],
  ['React', 'react.svg'],
  ['PostgreSQL', 'postgresql.svg'],
  ['Supabase', 'supabase.svg'],
  ['BullMQ', 'bullmq.ico'],
  ['Docker', 'docker.svg'],
] as const

export function ProfessionalExperience() {
  return (
    <section aria-labelledby="professional-experience" className="flex flex-col gap-4">
      <h2 id="professional-experience" className="text-sm font-medium text-foreground">Professional experience</h2>
      <article className="flex flex-col gap-3 border-l-2 border-border pl-4">
        <h3 className="font-medium text-foreground"><a href="https://creeto.ai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline decoration-border underline-offset-4 hover:decoration-current">
          <Image src="/brands/creeto-light.ico" alt="" width={20} height={20} className="size-5 object-contain dark:hidden" />
          <Image src="/brands/creeto-dark.ico" alt="" width={20} height={20} className="hidden size-5 object-contain dark:block" />
          Creeto AI ↗</a></h3>
        <p className="text-sm text-muted-foreground">Full Stack Developer / Founding Engineer · March–December 2026</p>
        <p className="text-sm leading-relaxed text-muted-foreground">Helped build and launch an AI platform that turns ideas into short videos. Our four-person engineering team shipped the first version in two months; the platform reached 2.5k+ users and 28+ paying customers.</p>
        <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">My work included:</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>An AI pipeline for research, fact-checking, and script generation using Claude, Gemini, GPT-4o, and Perplexity.</li>
            <li>A WhatsApp bot that let creators make videos through chat.</li>
            <li>Internal tools for managing users, audit logs, pricing, and costs.</li>
            <li>A versioned template system that allowed style changes without a code deployment.</li>
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Stack:</span>
          <ul aria-label="Technology stack" className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {STACK.map(([name, icon]) => (
              <li key={name} className="inline-flex items-center gap-1.5">
                <Image src={`/brands/stack/${icon}`} alt="" width={16} height={16} className="size-4 object-contain" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}
