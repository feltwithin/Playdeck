import { DojoPublishReview } from "@/features/dojo/studio/publish-review"

type Props = { params: Promise<{ slug: string }> }

export default async function DojoPublishPage(props: Props) {
  const { slug } = await props.params
  return <DojoPublishReview slug={slug} />
}
