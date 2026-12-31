'use client'

import { ChoiceGroup, InteractivePanel } from '@/components/content/interactive'
import { ImageLightbox } from '@/components/content/mdx/ImageLightbox'

import Image from 'next/image'
import { useState } from 'react'
import { HiOutlineArrowsPointingOut } from 'react-icons/hi2'

const galleries = {
  review: {
    title: 'Inside the review',
    description: 'Follow coverage from its assignment to report #7. Select an image to enlarge it.',
    tabs: [
      [
        'Hive',
        'Both reviewers finished. Both still want changes to the code.',
        ['tui-overview', 'Expanded Review thread in Hive with two assignments marked Needs changes'],
        ['phone-hive', 'Android Swarm overview grouping coverage and correctness under Needs You']
      ],
      [
        'Board',
        'The coordinator posted the two test cases in message #9. You can find that message on either device.',
        ['tui-board', 'Terminal Board showing the coverage finding and the coordinator’s handoff'],
        ['phone-updated', 'Android Board with the coordinator’s ninth message above the coverage report']
      ],
      [
        'Worker',
        'The worker finished in eight seconds. Its assignment, model, permissions and finding are still available.',
        [
          'tui-worker',
          'Hive Members with two pixel bees, coverage selected and its read-only review visible beside the roster'
        ],
        ['phone-worker', 'Android worker details with the task, verdict and first two tool calls']
      ],
      [
        'Replay',
        'I can step back through the handoff in the terminal. On the phone I can inspect the exact source the reviewer read.',
        ['tui-replay', 'Hive graph at event nine with both reviewers and the selected board post'],
        ['phone-trace', 'Android worker output showing Glob and Read followed by the contents of downloads.rs']
      ]
    ]
  },
  work: {
    title: 'From the second test to the test run',
    description:
      'These captures come from different points in the same sample project. The model proposed the tests. I ran them locally.',
    tabs: [
      [
        'Chat',
        'The follow-up asks for the case where the right match comes second.',
        ['tui-session', 'Terminal conversation showing the proposed Rust test for a match at index one'],
        ['phone-session', 'Android session with the same Rust test and the task list underneath']
      ],
      [
        'Tasks',
        'Task #3 depends on #2. This is how I left the list before compiling the tests.',
        ['tui-tasks', 'Terminal task list with the review complete and the byte comparison blocked by task two'],
        ['phone-taskview', 'Android Tasks dialog with the three download deduplication tasks']
      ],
      [
        'Jobs',
        'The test binary is a local background job. The terminal reports exit 0. Both clients show the same process ID.',
        ['tui-processes', 'Hive Processes showing the completed download-tests executable and its exit status'],
        ['phone-job', 'Android Processes view showing the same completed test command']
      ],
      [
        'History',
        'The terminal lets me choose a prompt to revisit. The phone menu also offers a fork and an export.',
        ['tui-prompts', 'Rewind picker with the two review prompts and a preview of the second one'],
        ['phone-menu', 'Android session menu with actions for forking, exporting, tasks and Swarm']
      ]
    ]
  },
  controls: {
    title: 'The controls I use between requests',
    description: 'The model list reflects this installation. Account access and reasoning options vary.',
    tabs: [
      [
        'Models',
        'I can choose a different model for the next reply and adjust its reasoning effort.',
        ['tui-model', 'Runleaf terminal model chooser with the current model selected'],
        ['phone-picker', 'Android model sheet with recent models and individual thinking levels']
      ],
      [
        'Access',
        'Provider and permission mode are independent. The terminal shown here was opened on a disposable project with full access.',
        ['tui-provider', 'Terminal provider list with OpenAI selected alongside Anthropic and Google'],
        ['tui-permissions', 'Terminal permissions panel describing each mode and showing bypassPermissions selected']
      ],
      [
        'Context',
        'I can change tool selection and caching in preferences, then look at reported cache reads in the chat.',
        ['tui-config', 'Runleaf preferences showing prompt cache, dynamic context, tool selection and image settings'],
        ['tui-cache', 'Terminal cache command reporting 2,028 tokens read from cache']
      ],
      [
        'Keys',
        'The command palette preserves my draft. The shortcut list follows my current queue and steer bindings.',
        ['tui-commands', 'Command palette showing new session, rewind, fork, side question and rename actions'],
        ['tui-keymaps', 'Searchable keyboard shortcuts for sending, steering and editing pending prompts']
      ]
    ]
  }
} as const

const controlLabels: Record<string, string> = {
  'tui-provider': 'Provider',
  'tui-permissions': 'Permissions',
  'tui-config': 'Preferences',
  'tui-cache': 'Cache reads',
  'tui-commands': 'Commands',
  'tui-keymaps': 'Shortcuts'
}

export function RunleafGallery({ section }: { section: keyof typeof galleries }) {
  const { title, description, tabs } = galleries[section]
  const [device, setDevice] = useState('Terminal')
  const [screen, setScreen] = useState('')
  const [expanded, setExpanded] = useState(false)

  return (
    <InteractivePanel
      title={title}
      eyebrow='Runleaf · Screen captures'
      ariaLabel={title}
      description={description}
      views={tabs.map(([label, caption, ...images]) => {
        const paired = images[1][0].startsWith('phone-')
        const options = images.map(([file]) => {
          const name = controlLabels[file] ?? (file.startsWith('phone-') ? 'Android' : 'Terminal')
          return { value: name, label: name }
        })
        const index = options[1].value === (paired ? device : screen) ? 1 : 0
        const [file, alt] = images[index]
        const src = `/images/runleaf/${file}.webp`
        const selected = options[index].label
        return {
          id: label.toLowerCase(),
          label,
          content: (
            <div className='flex flex-col gap-4'>
              <p className='text-foreground m-0 text-sm leading-6'>{caption}</p>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <ChoiceGroup
                  ariaLabel={`${label} ${paired ? 'device' : 'terminal screen'}`}
                  options={options}
                  value={selected}
                  onChange={paired ? setDevice : setScreen}
                />
                <button
                  type='button'
                  aria-label={`Enlarge ${selected} screenshot`}
                  onClick={() => setExpanded(true)}
                  className='text-muted-foreground hover:text-foreground flex size-10 items-center justify-center rounded-lg focus-visible:outline-2'
                >
                  <HiOutlineArrowsPointingOut aria-hidden className='size-5' />
                </button>
              </div>
              <button
                type='button'
                tabIndex={-1}
                aria-label={`Open ${selected} screenshot`}
                onClick={() => setExpanded(true)}
                className='bg-background/60 border-border flex w-full cursor-zoom-in justify-center overflow-hidden rounded-xl border'
              >
                <Image
                  key={file}
                  unoptimized
                  src={src}
                  alt={alt}
                  width={paired && index === 1 ? 960 : 2000}
                  height={paired && index === 1 ? 1797 : 1378}
                  className={`h-auto max-h-[68svh] w-full object-contain ${paired && index === 1 ? 'max-w-sm' : ''}`}
                />
              </button>
              {expanded && <ImageLightbox src={src} alt={alt} onClose={() => setExpanded(false)} />}
            </div>
          )
        }
      })}
    />
  )
}
