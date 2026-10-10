import { DojoPracticeScreen } from "@/features/dojo/practice-screen"

export const metadata = {
  title: "Practice — PlayDeck",
  description: "Adaptive practice, one problem at a time.",
}

type Props = {
  params: Promise<{ slug: string }>
}

export default async function DojoCoursePage(props: Props) {
  const { slug } = await props.params
  return <DojoPracticeScreen slug={slug} />
}
