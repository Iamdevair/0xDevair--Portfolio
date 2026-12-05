'use client'

import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'

const RESUME_DOCS = {
  metrics: {
    label: 'Full Metrics & Traction Edition',
    filename: 'Emmanuel_Okechi_Devair_Resume.pdf',
    path: '/cv/Emmanuel_Okechi_Devair_Resume.pdf',
    note: 'Includes impact metrics strip (Lendvest findings, OSS stars, Foundry tests) and Open-Source Traction table.',
  },
  concise: {
    label: 'Concise ATS Edition',
    filename: 'Emmanuel_Okechi_Devair_Resume_Concise.pdf',
    path: '/cv/Emmanuel_Okechi_Devair_Resume_Concise.pdf',
    note: 'Streamlined 2-page layout focused strictly on flagship systems, skills, security research, and education.',
  },
} as const

type DocKey = keyof typeof RESUME_DOCS

export default function CVPage() {
  const [selected, setSelected] = useState<DocKey>('metrics')
  const active = RESUME_DOCS[selected]

  return (
    <>
      <Nav />
      <main className="py-10 sm:py-14">
        <div className="spec-container max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelected('metrics')}
                className={
                  selected === 'metrics'
                    ? 'btn-copper !py-1.5 !px-3.5 !text-xs'
                    : 'btn-outline !py-1.5 !px-3.5 !text-xs'
                }
              >
                {RESUME_DOCS.metrics.label}
              </button>
              <button
                type="button"
                onClick={() => setSelected('concise')}
                className={
                  selected === 'concise'
                    ? 'btn-copper !py-1.5 !px-3.5 !text-xs'
                    : 'btn-outline !py-1.5 !px-3.5 !text-xs'
                }
              >
                {RESUME_DOCS.concise.label}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link href="/" className="btn-outline !py-1.5 !px-3.5 !text-xs">
                Back to Portfolio
              </Link>
              <a
                href={active.path}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !py-1.5 !px-3.5 !text-xs font-mono"
              >
                Open in New Tab
              </a>
              <a
                href={active.path}
                download={active.filename}
                className="btn-copper !py-1.5 !px-3.5 !text-xs"
              >
                Download PDF
              </a>
            </div>
          </div>

          <p className="text-xs text-ink-secondary font-mono mb-6">{active.note}</p>

          <div className="spec-panel overflow-hidden bg-surface">
            <iframe
              key={active.path}
              src={`${active.path}#view=FitH`}
              title={`Emmanuel Okechi Resume — ${active.label}`}
              className="w-full h-[82vh] min-h-[680px] border-0 bg-white"
            />
          </div>
        </div>
      </main>
    </>
  )
}
