import { createFileRoute } from '@tanstack/react-router'
import { WritingArchivePage } from '../components/writing-archive-page'
import { createWritingArchiveHead } from '../lib/head'

export const Route = createFileRoute('/writing/')({
  head: () => createWritingArchiveHead(),
  component: WritingArchivePage,
})
