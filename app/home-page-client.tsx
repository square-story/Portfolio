'use client'

import Link from 'next/link'
import { useWebHaptics } from 'web-haptics/react'
import { useSound } from '@/hooks/use-sound'
import { clickSoftSound } from '@/lib/click-soft'
import { motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { ArrowUpRight, BriefcaseBusiness, FileDown, Mail } from 'lucide-react'
import { Magnetic } from '@/components/motion-primitives/magnetic'
import { InteractiveHeadline } from '@/components/interactive-headline'

const SELECTED_WORK = [
    {
        name: 'Creeto AI',
        logo: '/brands/creeto-light.ico',
        darkLogo: '/brands/creeto-dark.ico',
        label: 'Founding engineer',
        description: 'Helped a four-person team launch an AI video platform in two months.',
        href: '/work#professional-experience',
    },
    {
        name: 'Blipko',
        logo: '/brands/blipko.ico',
        darkLogo: undefined,
        label: 'Independent project',
        description: 'A conversational budget tracker I design, build, and maintain.',
        href: '/work/blipko',
    },
    {
        name: 'Inspecto',
        logo: '/brands/inspecto.ico',
        darkLogo: undefined,
        label: 'Independent project',
        description: 'Vehicle inspections with booking, payments, and real-time updates.',
        href: '/work/inspecto',
    },
]

export default function HomePageClient() {
    const shouldReduceMotion = useReducedMotion()
    const { trigger } = useWebHaptics()
    const [playClick] = useSound(clickSoftSound)

    return (
        <motion.div
            className="flex flex-col gap-16 sm:gap-20"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <section aria-labelledby="intro-heading" className="flex flex-col items-start gap-6">
                <div className="flex items-center gap-4">
                    <motion.button
                        type="button"
                        aria-label="Play profile click effect"
                        className="size-16 shrink-0 cursor-pointer overflow-hidden rounded-full bg-secondary ring-1 ring-border focus-visible:outline-2 focus-visible:outline-offset-4"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                        onClick={() => { trigger('medium'); playClick(); }}
                    >
                        <Image src="/instagram-profile.png" alt="Mohammed Sadik K P" width={64} height={64} priority className="size-full object-cover" />
                    </motion.button>
                    <div className="flex min-w-0 flex-col gap-1.5">
                        <h1 id="intro-heading" className="text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-[28px]">MOHAMMED SADIK K P</h1>
                        <p className="text-[15px] leading-6 text-muted-foreground"><InteractiveHeadline text="Full Stack Developer" /></p>
                    </div>
                </div>
                <p className="max-w-lg text-base leading-7 text-muted-foreground">
                    Previously a founding engineer at{' '}
                    <a href="https://creeto.ai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-sm align-baseline font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">
                        <Image src="/brands/creeto-light.ico" alt="" width={16} height={16} className="size-4 rounded-sm dark:hidden" />
                        <Image src="/brands/creeto-dark.ico" alt="" width={16} height={16} className="hidden size-4 rounded-sm dark:block" />
                        Creeto AI
                    </a>. Building{' '}
                    <a href="https://blipko.lol" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-sm align-baseline font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">
                        <Image src="/brands/blipko.ico" alt="" width={16} height={16} className="size-4 rounded-sm" />
                        Blipko
                    </a>.
                </p>
                <div className="flex flex-col gap-1 text-sm leading-6 text-muted-foreground">
                    <p>Kerala, India · Remote preferred</p>
                    <p>Available immediately for full-stack &amp; backend roles.</p>
                </div>
                <nav aria-label="Hiring actions" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <Link href="/work" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"><BriefcaseBusiness aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />View work<ArrowUpRight aria-hidden="true" className="size-3.5 text-muted-foreground" /></Link>
                    </Magnetic>
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <a href="/resume.pdf" download="Mohammed-Sadik-Resume.pdf" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"><FileDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />Résumé</a>
                    </Magnetic>
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <a href="mailto:sadik.build@gmail.com" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"><Mail aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />Email</a>
                    </Magnetic>
                </nav>
            </section>

            <section aria-labelledby="selected-work" className="flex flex-col gap-5">
                <h2 id="selected-work" className="text-sm font-medium text-muted-foreground">Selected work</h2>
                <ul className="divide-y divide-border border-y border-border">
                    {SELECTED_WORK.map((work) => (
                        <li key={work.name}>
                            <Link href={work.href} className="group flex items-start justify-between gap-4 rounded-sm py-6 focus-visible:outline-2 focus-visible:outline-offset-4">
                                <div className="flex flex-col gap-2">
                                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                        <span className="inline-flex items-center gap-2">
                                            <Image src={work.logo} alt="" width={20} height={20} className={work.darkLogo ? 'size-5 shrink-0 rounded-sm object-contain dark:hidden' : 'size-5 shrink-0 rounded-sm object-contain'} />
                                            {work.darkLogo && <Image src={work.darkLogo} alt="" width={20} height={20} className="hidden size-5 shrink-0 rounded-sm object-contain dark:block" />}
                                        <h3 className="text-base font-medium text-foreground decoration-border underline-offset-4 group-hover:underline">{work.name}</h3>
                                        </span>
                                        <span className="text-xs text-muted-foreground">{work.label}</span>
                                    </div>
                                    <p className="max-w-md text-sm leading-6 text-muted-foreground">{work.description}</p>
                                </div>
                                <span aria-hidden="true" className="mt-1 text-muted-foreground transition-colors group-hover:text-foreground">↗</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="get-in-touch" className="flex flex-col gap-4">
                <h2 id="get-in-touch" className="text-xl font-medium tracking-tight text-foreground"><InteractiveHeadline text="Let’s build something useful." /></h2>
                <p className="text-sm leading-6 text-muted-foreground">Have a full-stack or backend role in mind? I’d love to hear about it.</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <a href="mailto:sadik.build@gmail.com" className="inline-flex min-h-11 items-center rounded-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">sadik.build@gmail.com</a>
                    </Magnetic>
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <a href="https://www.linkedin.com/in/sadikkp" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">LinkedIn ↗</a>
                    </Magnetic>
                    <Magnetic intensity={0.15} range={70} springOptions={{ stiffness: 180, damping: 20 }}>
                        <a href="https://github.com/square-story" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">GitHub ↗</a>
                    </Magnetic>
                </div>
            </section>
        </motion.div>
    )
}
