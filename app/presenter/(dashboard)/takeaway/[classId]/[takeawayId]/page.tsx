import { TakeawayEditorClient } from "@/features/takeaway/components/takeaway-editor-client"

export const metadata = {
  title: "Edit TakeAway — PlayDeck",
  description: "Edit a TakeAway lesson.",
}

type Props = {
  params: Promise<{ classId: string; takeawayId: string }>
}

export default async function TakeawayEditPage(props: Props) {
  const { classId, takeawayId } = await props.params
  return <TakeawayEditorClient classId={classId} takeawayId={takeawayId} />
}
