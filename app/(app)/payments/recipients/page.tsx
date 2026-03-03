import { PageHeader } from "@/components/page-header"
import { RecipientsList } from "@/components/payments/recipients-list"

export default function RecipientsPage() {
  return (
    <>
      <PageHeader title="Prijemcovia" showBack />
      <RecipientsList />
    </>
  )
}
