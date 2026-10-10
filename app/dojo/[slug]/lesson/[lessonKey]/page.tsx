import { DojoLessonSlicePlayer } from "@/features/dojo/lesson-slice-player"

export const metadata = {
  title: "Lesson — PlayDeck",
  description: "A short lesson from Dojo.",
}

type Props = {
  params: Promise<{ slug: string; lessonKey: string }>
}

export default async function DojoLessonPage(props: Props) {
  const { slug, lessonKey } = await props.params
  return (
    <DojoLessonSlicePlayer
      slug={slug}
      lessonKey={decodeURIComponent(lessonKey)}
    />
  )
}
