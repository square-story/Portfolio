import HomePageClient from './home-page-client'
import { WEBSITE_URL } from '@/lib/constants'

export const metadata = {
  description: 'Mohammed Sadik builds web applications and AI features. Based in Kerala, India, and available immediately for full-stack and backend roles. Remote preferred.',
  alternates: { canonical: '/' },
}

export const revalidate = 60

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'MOHAMMED SADIK K P',
            url: WEBSITE_URL,
            image: `${WEBSITE_URL}/instagram-profile.png`,
            jobTitle: 'Full Stack Developer',
            description: 'Full stack developer available immediately for full-stack and backend roles. Remote preferred.',
            homeLocation: { '@type': 'Place', name: 'Kerala, India' },
            sameAs: [
              'https://github.com/square-story',
              'https://twitter.com/sadikbuilds',
              'https://www.linkedin.com/in/sadikkp',
              'https://www.instagram.com/square_story/',
            ],
          }),
        }}
      />
      <HomePageClient />
    </>
  )
}
