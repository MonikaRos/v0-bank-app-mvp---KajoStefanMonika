import { PageHeader } from "@/components/page-header"
import { SendPaymentForm } from "@/components/payments/send-payment-form"

export default function SendPaymentPage() {
  return (
    <>
      <PageHeader title="Poslat peniaze" showBack />
      <SendPaymentForm />
    </>
  )
}
