"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockTemplates, mockRecipients } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { Star, ArrowUpRight, Plus } from "lucide-react"
import { toast } from "sonner"
import { EmptyState } from "@/components/state-views"

export function TemplatesList() {
  if (mockTemplates.length === 0) {
    return (
      <div className="p-4">
        <EmptyState
          icon={Star}
          title="Ziadne sablony"
          description="Vytvorte si sablony pre rychle platby."
          action={
            <Button size="sm">
              <Plus className="mr-1.5 h-4 w-4" />
              Nova sablona
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      <Button variant="outline" className="w-full">
        <Plus className="mr-1.5 h-4 w-4" />
        Nova sablona
      </Button>

      {mockTemplates.map((template) => {
        const recipient = mockRecipients.find(
          (r) => r.id === template.recipientId
        )
        return (
          <Card key={template.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Star className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">
                    {template.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {recipient?.name} &middot;{" "}
                    {formatCurrency(template.amount)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toast.success("Platba zo sablony odoslana")}
                aria-label="Pouzit sablonu"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
