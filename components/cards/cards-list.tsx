"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockCards } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { cn } from "@/lib/utils"
import { Plus, Wifi, CreditCard, ShieldCheck } from "lucide-react"

export function CardsList() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Moje karty</h2>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-primary">
          <Plus className="mr-1 h-3.5 w-3.5" />
          Nova karta
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {mockCards.map((card) => (
          <Link key={card.id} href={`/cards/${card.id}`}>
            {/* Visual Card */}
            <div
              className={cn(
                "relative overflow-hidden rounded-2xl p-5 text-primary-foreground transition-shadow hover:shadow-lg",
                card.brand === "visa"
                  ? "bg-primary"
                  : "bg-foreground"
              )}
            >
              {/* Background decoration */}
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-foreground/5" />
              <div className="pointer-events-none absolute -bottom-12 -left-4 h-28 w-28 rounded-full bg-primary-foreground/5" />

              <div className="relative">
                {/* Top Row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {card.type === "virtual" ? (
                      <ShieldCheck className="h-5 w-5 opacity-80" />
                    ) : (
                      <CreditCard className="h-5 w-5 opacity-80" />
                    )}
                    <span className="text-xs font-medium opacity-80">
                      {card.type === "virtual" ? "Virtualna karta" : "Fyzicka karta"}
                    </span>
                  </div>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "text-xs border-0",
                      card.status === "active"
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : card.status === "frozen"
                          ? "bg-blue-300/30 text-blue-100"
                          : "bg-destructive/30 text-destructive-foreground"
                    )}
                  >
                    {card.status === "active"
                      ? "Aktivna"
                      : card.status === "frozen"
                        ? "Zmrazena"
                        : "Blokovana"}
                  </Badge>
                </div>

                {/* Card Number */}
                <p className="mt-6 font-mono text-lg tracking-widest">
                  {card.cardNumber}
                </p>

                {/* Bottom Row */}
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs opacity-60">Drzitel</p>
                    <p className="text-sm font-medium">{card.holderName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-60">Platnost</p>
                    <p className="text-sm font-medium">{card.expiryDate}</p>
                  </div>
                </div>

                {/* Icons */}
                <div className="mt-3 flex items-center gap-3">
                  {card.contactless && <Wifi className="h-4 w-4 opacity-60" />}
                  <span className="text-xs font-semibold uppercase opacity-80">
                    {card.brand}
                  </span>
                </div>
              </div>
            </div>

            {/* Card Limits */}
            <Card className="mt-2">
              <CardContent className="flex items-center justify-between p-3">
                <div>
                  <p className="text-xs text-muted-foreground">Denný limit</p>
                  <p className="text-sm font-medium text-card-foreground">
                    {formatCurrency(card.dailyLimit)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Mesacny limit</p>
                  <p className="text-sm font-medium text-card-foreground">
                    {formatCurrency(card.monthlyLimit)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
