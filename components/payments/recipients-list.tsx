"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockRecipients } from "@/lib/mock-data"
import { Star, Plus, ArrowUpRight, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function RecipientsList() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <Button variant="outline" className="w-full">
        <Plus className="mr-1.5 h-4 w-4" />
        Novy prijemca
      </Button>

      {mockRecipients.map((recipient) => (
        <Card key={recipient.id}>
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full",
                  recipient.isFavorite
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <span className="text-sm font-bold">
                  {recipient.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-medium text-card-foreground">
                    {recipient.name}
                  </p>
                  {recipient.isFavorite && (
                    <Star className="h-3 w-3 fill-primary text-primary" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Building2 className="h-3 w-3" />
                  {recipient.bankName}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" asChild aria-label="Poslat peniaze">
              <Link href={`/payments/send?recipient=${recipient.id}`}>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
