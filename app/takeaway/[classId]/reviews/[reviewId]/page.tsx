import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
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
    <div className="live-frost min-h-svh px-3 py-4 sm:px-6 sm:py-8">
      <ClearSkyBackground />
      <div className="glass-panel mx-auto max-w-7xl rounded-3xl text-[#1c2740]">
        <ReviewDetail
          reviewId={reviewId}
          backHref={`/takeaway/${classId}`}
          backLabel="Class"
        />
      </div>
    </div>
  )
}
