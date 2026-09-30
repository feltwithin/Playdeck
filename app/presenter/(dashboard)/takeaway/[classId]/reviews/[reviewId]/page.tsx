import { ReviewDetail } from "@/features/reviews/components/review-detail"

export const metadata = {
  title: "Review — PlayDeck",
  description: "Preview a student's review.",
}

type Props = {
  params: Promise<{ classId: string; reviewId: string }>
}

export default async function TeacherReviewPreviewPage(props: Props) {
  const { classId, reviewId } = await props.params
  return (
    <ReviewDetail
      reviewId={reviewId}
      backHref={`/presenter/takeaway/${classId}`}
      backLabel="Class"
    />
  )
}
