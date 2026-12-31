'use client'

import { ChoiceGroup, InteractivePanel } from '@/components/content/interactive'

import { useState } from 'react'

const stages = [
  {
    label: '1. Stream',
    rows: 2,
    queued: false,
    note: 'The terminal runs ls. Android can already show the result, a.py, and the first bit of the answer.'
  },
  {
    label: '2. Queue',
    rows: 2,
    queued: true,
    note: 'I send “also” from Android. The terminal owns this turn, so the follow-up waits in the phone server’s inbox.'
  },
  {
    label: '3. Save',
    rows: 4,
    queued: true,
    note: 'I steer from the terminal. The session file now contains four messages. The stream is still open. The phone should show four messages, not eight.'
  },
  {
    label: '4. Finish',
    rows: 6,
    queued: false,
    note: 'The stream closes. The first four messages keep their IDs. The server runs the queued prompt once and the scripted engine echoes it.'
  }
]
const messages = [
  ['Terminal', 'from the terminal'],
  ['Agent', 'half'],
  ['Terminal', 'correction'],
  ['Agent', 'whole'],
  ['Android', 'also'],
  ['Agent', 'echo also']
]

export function RunleafHandoff() {
  const [stage, select] = useState(stages[0])
  return (
    <InteractivePanel
      title='One reply on two screens'
      ariaLabel='Runleaf handoff replay'
      eyebrow='Runleaf · Test replay'
      description='Step through the phone server test. The messages are the literal test inputs and outputs. The numbers show their order in the chat.'
      views={[
        {
          id: 'trace',
          label: 'Replay',
          content: (
            <div className='space-y-4'>
              <ChoiceGroup
                ariaLabel='Test step'
                options={stages.map(({ label }) => ({ label, value: label }))}
                value={stage.label}
                onChange={(label) => select(stages.find((s) => s.label === label) ?? stages[0])}
              />
              <div aria-live='polite' aria-atomic='true' className='space-y-3'>
                <p className='m-0 text-sm leading-6'>{stage.note}</p>
                <ol className='bg-card border-border divide-border m-0 divide-y rounded-xl border px-3 text-sm'>
                  {messages.slice(0, stage.rows).map(([source, text], idx) => (
                    <li key={text} className='flex flex-wrap items-baseline gap-x-3 py-2'>
                      <span className='text-muted-foreground text-xs tabular-nums'>{idx + 1}</span>
                      <span className='w-16 font-medium'>{source}</span>
                      <code className='font-mono text-xs sm:text-sm'>{text}</code>
                    </li>
                  ))}
                </ol>
                <div className='text-muted-foreground text-sm'>
                  {stage.queued ? 'Waiting in the inbox · “also”' : 'Inbox empty'}
                </div>
              </div>
            </div>
          )
        }
      ]}
    />
  )
}
