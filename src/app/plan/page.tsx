import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Workspace } from '@/components/workspace/Workspace'

export const metadata: Metadata = { title: 'Plan' }

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="frame" style={{ paddingBlock: '3rem' }}>Opening your plan…</div>}>
      <Workspace />
    </Suspense>
  )
}
