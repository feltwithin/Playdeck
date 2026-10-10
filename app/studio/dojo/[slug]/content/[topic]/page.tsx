import { DojoTopicEditor } from "@/features/dojo/studio/topic-editor"

type Props = {
  params: Promise<{ slug: string; topic: string }>
  searchParams: Promise<{ line?: string }>
}

export default async function DojoTopicPage(props: Props) {
  const { slug, topic } = await props.params
  const { line } = await props.searchParams
  const initialLine = Number(line)
  return (
    <DojoTopicEditor
      slug={slug}
      topicKey={topic}
      initialLine={Number.isInteger(initialLine) && initialLine > 0 ? initialLine : undefined}
    />
  )
}
