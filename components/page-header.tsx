"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
  title: string
  showBack?: boolean
  action?: React.ReactNode
}

export function PageHeader({ title, showBack = false, action }: PageHeaderProps) {
  const router = useRouter()

  return (
    <header className="sticky top-0 z-40 flex items-center border-b border-border bg-card px-4 py-3">
      {showBack && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="mr-2 -ml-2"
          aria-label="Spat"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
      )}
      <h1 className="flex-1 text-lg font-semibold text-card-foreground text-balance">
        {title}
      </h1>
      {action && <div>{action}</div>}
    </header>
  )
}
