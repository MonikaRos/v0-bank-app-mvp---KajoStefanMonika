import { PageHeader } from "@/components/page-header"
import { RequestMoney } from "@/components/payments/request-money"

export default function RequestMoneyPage() {
  return (
    <>
      <PageHeader title="Poziadat o peniaze" showBack />
      <RequestMoney />
    </>
  )
}
