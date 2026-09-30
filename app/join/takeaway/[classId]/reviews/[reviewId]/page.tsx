import { ReviewDetail } from "@/features/reviews/components/review-detail"

export const metadata = {
  title: "Review — PlayDeck",
  description: "Your graded review with feedback.",
}

type Props = {
  params: Promise<{ classId: string; reviewId: string }>
}

export default async function StudentReviewPage(props: Props) {
  const { classId, reviewId } = await props.params
  return (
    <ReviewDetail
      reviewId={reviewId}
      backHref={`/join/takeaway/${classId}`}
      backLabel="Class"
    />
  )
}
