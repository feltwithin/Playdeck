import { AcceptLink } from "./accept-link"

type Props = {
  searchParams: Promise<{ __clerk_ticket?: string }>
}

/** Redeems an admin-minted sign-in link, then sends the student to /join. */
export default async function AcceptLinkPage({ searchParams }: Props) {
  const { __clerk_ticket: ticket } = await searchParams
  return <AcceptLink ticket={ticket ?? null} />
}
