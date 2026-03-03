import { PageHeader } from "@/components/page-header"
import { AccountsDashboard } from "@/components/accounts/accounts-dashboard"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AccountsPage() {
  return (
    <>
      <PageHeader
        title="Ucty"
        action={
          <Button variant="ghost" size="icon" aria-label="Notifikacie">
            <Bell className="h-5 w-5" />
          </Button>
        }
      />
      <AccountsDashboard />
    </>
  )
}
