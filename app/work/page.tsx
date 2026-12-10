import { InteractiveHeadline } from '@/components/interactive-headline'
import { ProjectShowcase } from "@/components/ui/project-showcase";

import { ProfessionalExperience } from "@/components/professional-experience";

export const metadata = {
    title: 'Work',
    description: 'Professional experience at Creeto AI and independent projects by Mohammed Sadik.',
    alternates: { canonical: '/work' },
}

export default function WorkPage() {
    return (
        <section className="mx-auto w-full">
            <h1 className="mb-8 text-2xl font-medium text-foreground"><InteractiveHeadline text="Work" /></h1>
            <ProfessionalExperience />
            <ProjectShowcase />
        </section>
    )
}
