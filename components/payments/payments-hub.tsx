"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpRight,
  ArrowDownLeft,
  FileText,
  Users,
  Clock,
  Star,
} from "lucide-react"
import {
  mockRecipients,
  mockTemplates,
  mockMoneyRequests,
} from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { cn } from "@/lib/utils"

const quickActions = [
  {
    href: "/payments/send",
    label: "Poslat peniaze",
    icon: ArrowUpRight,
    color: "bg-primary/10 text-primary",
  },
  {
    href: "/payments/request",
    label: "Poziadat",
    icon: ArrowDownLeft,
    color: "bg-accent/10 text-accent",
  },
  {
    href: "/payments/templates",
    label: "Sablony",
    icon: FileText,
    color: "bg-muted text-muted-foreground",
  },
  {
    href: "/payments/recipients",
    label: "Prijemcovia",
    icon: Users,
    color: "bg-muted text-muted-foreground",
  },
]

export function PaymentsHub() {
  const pendingRequests = mockMoneyRequests.filter(
    (r) => r.status === "pending"
  )
  const favoriteRecipients = mockRecipients.filter((r) => r.isFavorite)

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full",
                    action.color
                  )}
                >
                  <action.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-card-foreground">
                  {action.label}
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-foreground">
                Cakajuce ziadosti
              </h2>
              <Badge variant="destructive" className="h-5 px-1.5 text-xs">
                {pendingRequests.length}
              </Badge>
            </div>
          </div>
          <Card>
            <CardContent className="divide-y divide-border p-0">
              {pendingRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-warning/10">
                      <Clock className="h-4 w-4 text-warning" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">
                        {req.fromName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {req.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-card-foreground">
                      {formatCurrency(req.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Favorite Recipients */}
      <div>
        <h2 className="mb-2 text-sm font-semibold text-foreground">
          Oblubenni prijemcovia
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {favoriteRecipients.map((recipient) => (
            <Link
              key={recipient.id}
              href={`/payments/send?recipient=${recipient.id}`}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="text-sm font-bold">
                  {recipient.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <span className="w-16 text-center text-xs text-muted-foreground truncate">
                {recipient.name.split(" ")[0]}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Sablony platieb</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-primary"
            asChild
          >
            <Link href="/payments/templates">Vsetky</Link>
          </Button>
        </div>
        <Card>
          <CardContent className="divide-y divide-border p-0">
            {mockTemplates.map((template) => {
              const recipient = mockRecipients.find(
                (r) => r.id === template.recipientId
              )
              return (
                <div
                  key={template.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                      <Star className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">
                        {template.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {recipient?.name}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-card-foreground">
                    {formatCurrency(template.amount)}
                  </span>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
