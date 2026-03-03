import { PageHeader } from "@/components/page-header"
import { AccountDetail } from "@/components/accounts/account-detail"

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <>
      <PageHeader title="Detail uctu" showBack />
      <AccountDetail accountId={id} />
    </>
  )
}
