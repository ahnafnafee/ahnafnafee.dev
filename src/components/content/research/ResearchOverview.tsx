import { SectionHeading } from './SectionHeading'

import Link from 'next/link'

export const ResearchOverview: React.FunctionComponent = () => {
  return (
    <section className='mb-10 md:mb-12'>
      <SectionHeading>Overview</SectionHeading>
      <p className='mb-4 text-base leading-7 text-gray-700 dark:text-gray-300'>
        I study how to evaluate machine learning systems in the settings where people use them. In recommendation, my{' '}
        <Link href='/research/recommendation-decision-lab' className='text-link'>
          Recommendation Decision Lab
        </Link>{' '}
        compares ranking and fallback strategies. In the lab, I design studies of interactive experiences and build the
        tools needed to run and validate them.
      </p>
      <div className='rounded-lg border-l-4 border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 p-4 dark:from-gray-800/60 dark:to-gray-800/40'>
        <p className='mb-2 text-sm font-semibold tracking-wide text-gray-800 uppercase dark:text-gray-200'>
          Research focus
        </p>
        <ul className='space-y-1 text-sm leading-6 text-gray-700 md:text-base md:leading-7 dark:text-gray-300'>
          <li>
            <strong className='text-gray-900 dark:text-gray-100'>Recommender systems</strong> and ranking evaluation
            with temporal splits and simple baselines.
          </li>
          <li>
            <strong className='text-gray-900 dark:text-gray-100'>ML systems</strong> for reproducible training,
            experiment tracking, and validation.
          </li>
          <li>
            <strong className='text-gray-900 dark:text-gray-100'>Human-computer interaction</strong> in immersive
            environments.
          </li>
          <li>
            <strong className='text-gray-900 dark:text-gray-100'>3D graphics</strong> for modeling, rendering, and
            immersive applications.
          </li>
        </ul>
      </div>
    </section>
  )
}
