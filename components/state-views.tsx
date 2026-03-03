"use client"

import { AlertTriangle, Inbox, Loader2, Construction } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function LoadingState({ message = "Nacitavam..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16" role="status">
      <Loader2 className="mb-4 h-8 w-8 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
      <span className="sr-only">{message}</span>
    </div>
  )
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
        <Icon className="h-7 w-7 text-muted-foreground" />
      </div>
      <h3 className="mb-1 text-base font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mb-4 max-w-xs text-sm text-muted-foreground">{description}</p>
      )}
      {action}
    </div>
  )
}

export function ErrorState({
  title = "Nieco sa pokazilo",
  description = "Nepodarilo sa nacitat data. Skuste to znova.",
  onRetry,
}: {
  title?: string
  description?: string
  onRetry?: () => void
}) {
  return (
    <Card className="mx-4 my-8 border-destructive/20 bg-destructive/5">
      <CardContent className="flex flex-col items-center py-8 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="h-7 w-7 text-destructive" />
        </div>
        <h3 className="mb-1 text-base font-semibold text-foreground">{title}</h3>
        <p className="mb-4 max-w-xs text-sm text-muted-foreground">{description}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry} size="sm">
            Skusit znova
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export function ComingSoonState({ section }: { section: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
        <Construction className="h-7 w-7 text-primary" />
      </div>
      <h3 className="mb-1 text-base font-semibold text-foreground">Pripravujeme</h3>
      <p className="max-w-xs text-sm text-muted-foreground">
        {"Sekcia "}{section}{" sa pripravuje. Coskoro bude dostupna."}
      </p>
    </div>
  )
}
