import { PageHeader } from "@/components/page-header"
import { CardDetail } from "@/components/cards/card-detail"

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <>
      <PageHeader title="Detail karty" showBack />
      <CardDetail cardId={id} />
    </>
  )
}
