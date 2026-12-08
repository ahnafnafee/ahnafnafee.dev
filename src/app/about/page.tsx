import { generateOgImage } from '@/libs/metapage'

import type { Metadata } from 'next'
import Link from 'next/link'

const ABOUT_OG_IMAGE = generateOgImage({
  title: 'About',
  subTitle: 'Ahnaf An Nafee — Machine Learning, Recommenders & HCI',
  type: 'page'
})

const ABOUT_DESCRIPTION = 'Computer science PhD student working on recommender systems, applied ML, and HCI.'

export const metadata: Metadata = {
  title: 'About - Ahnaf An Nafee',
  description:
    'Ahnaf An Nafee is a computer science PhD student at George Mason University and former startup CTO working on recommender systems, applied ML, and HCI.',
  keywords: [
    'about ahnaf an nafee',
    'machine learning researcher',
    'recommender systems',
    'HCI',
    '3d graphics',
    'gmu phd',
    'dcxr lab'
  ],
  alternates: {
    canonical: 'https://www.ahnafnafee.dev/about'
  },
  openGraph: {
    title: 'About - Ahnaf An Nafee',
    description: ABOUT_DESCRIPTION,
    url: 'https://www.ahnafnafee.dev/about',
    siteName: 'Ahnaf An Nafee',
    images: [
      {
        url: ABOUT_OG_IMAGE,
        width: 1200,
        height: 600,
        alt: 'About - Ahnaf An Nafee'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About - Ahnaf An Nafee',
    description: ABOUT_DESCRIPTION,
    images: [ABOUT_OG_IMAGE]
  }
}

export default function AboutPage() {
  return (
    <main className='layout'>
      <div className='mx-auto max-w-4xl py-8'>
        <h1 className='mb-8 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white'>About</h1>

        <div className='prose prose-gray dark:prose-invert max-w-none'>
          <section className='mb-8'>
            <p className='mb-4'>
              I&rsquo;m Ahnaf An Nafee, a computer science PhD student in the DCXR Lab at George Mason University,
              advised by Dr. Lap-Fai (Craig) Yu. My lab work combines machine learning and human-computer interaction to
              study how people use immersive systems. I design and pilot experiments and build the software that runs
              them.
            </p>
            <p className='mb-4'>
              I also work on live recommenders at{' '}
              <a href='https://player2app.com/' className='text-link'>
                Player 2
              </a>
              , where my work includes graph neural networks for recommendation and tools for comparing candidate
              models. Before graduate school, I led engineering as a startup CTO and shipped software across the full
              stack.
            </p>
          </section>

          <section className='mb-8'>
            <h2 className='mb-4 text-2xl font-semibold'>What This Site Is</h2>
            <p className='mb-4'>This site is my portfolio and personal blog. It brings together three things:</p>
            <ul className='mb-4 list-disc pl-6'>
              <li>
                <Link href='/blog' className='text-link'>
                  The blog
                </Link>{' '}
                — long-form, first-person write-ups on AI, 3D graphics, and software engineering: things I&rsquo;ve
                built, tools I&rsquo;ve shipped, and problems I&rsquo;ve worked through in detail.
              </li>
              <li>
                <Link href='/portfolio' className='text-link'>
                  The portfolio
                </Link>{' '}
                — selected projects spanning games, developer tooling, mobile apps, and research prototypes.
              </li>
              <li>
                <Link href='/research' className='text-link'>
                  Research
                </Link>{' '}
                — studies and prototypes in recommender systems, HCI, and graphics.
              </li>
            </ul>
          </section>

          <section className='mb-8'>
            <h2 className='mb-4 text-2xl font-semibold'>What I Write About</h2>
            <p className='mb-4'>
              Most posts here start from something I actually built and needed to understand well. Recurring themes
              include applied machine learning and local LLM workflows, 3D graphics and rendering, developer tools and
              automation, and the engineering trade-offs behind shipping software as a small team or a solo developer.
              Every post is original and written from firsthand experience.
            </p>
          </section>

          <section className='mb-8'>
            <h2 className='mb-4 text-2xl font-semibold'>Get in Touch</h2>
            <p className='mb-4'>
              You can read more about my background on my{' '}
              <Link href='/resume' className='text-link'>
                resume
              </Link>
              , or reach me directly through the{' '}
              <Link href='/contact' className='text-link'>
                contact page
              </Link>
              . I&rsquo;m always happy to talk about research, collaborations, or anything I&rsquo;ve written here.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
