import { PageHeader } from "@/components/page-header"
import { TemplatesList } from "@/components/payments/templates-list"

export default function TemplatesPage() {
  return (
    <>
      <PageHeader title="Sablony platieb" showBack />
      <TemplatesList />
    </>
  )
}
