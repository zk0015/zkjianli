import { createFileRoute, notFound } from '@tanstack/react-router'
import { WritingPostPage } from '../components/writing-post-page'
import { createWritingPostHead } from '../lib/head'
import { getWritingPost } from '../lib/writing'

export const Route = createFileRoute('/writing/$slug')({
  loader: ({ params }) => {
    const post = getWritingPost(params.slug)
    if (!post) throw notFound()
    return { post }
  },
  head: ({ loaderData, params }) =>
    createWritingPostHead(loaderData?.post ?? getWritingPost(params.slug)),
  component: WritingPostRoute,
})

function WritingPostRoute() {
  const { post } = Route.useLoaderData()
  return <WritingPostPage post={post} />
}
