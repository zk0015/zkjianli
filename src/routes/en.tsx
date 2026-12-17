import { createFileRoute } from '@tanstack/react-router'
import { ResumePage } from '../components/resume-page'
import { createResumeHead } from '../lib/head'

export const Route = createFileRoute('/en')({
  head: () => createResumeHead('en'),
  component: () => <ResumePage lang="en" />,
})
