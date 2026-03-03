"use client"

import Link from "next/link"
import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockAccounts, mockTransactions } from "@/lib/mock-data"
import { formatCurrency, formatDateShort } from "@/lib/format"
import { cn } from "@/lib/utils"

export function AccountsDashboard() {
  const [balanceVisible, setBalanceVisible] = useState(true)

  const totalBalance = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const recentTransactions = mockTransactions
    .filter((t) => t.accountId === "acc-1")
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Total Balance Card */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm opacity-80">Celkovy zostatok</p>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setBalanceVisible(!balanceVisible)}
              aria-label={balanceVisible ? "Skryt zostatok" : "Zobrazit zostatok"}
            >
              {balanceVisible ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
            </Button>
          </div>
          <p className="mt-1 text-3xl font-bold tracking-tight">
            {balanceVisible ? formatCurrency(totalBalance) : "****,** \u20AC"}
          </p>

          {/* Quick Actions */}
          <div className="mt-5 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="flex-1 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 border-0"
              asChild
            >
              <Link href="/payments/send">
                <ArrowUpRight className="mr-1.5 h-4 w-4" />
                Poslat
              </Link>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="flex-1 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 border-0"
              asChild
            >
              <Link href="/payments/request">
                <ArrowDownLeft className="mr-1.5 h-4 w-4" />
                Poziadat
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account List */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Moje ucty</h2>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-primary">
            <Plus className="mr-1 h-3.5 w-3.5" />
            Novy ucet
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          {mockAccounts.map((account) => (
            <Link key={account.id} href={`/accounts/${account.id}`}>
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold",
                        account.type === "student"
                          ? "bg-primary/10 text-primary"
                          : "bg-accent/10 text-accent"
                      )}
                    >
                      {account.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">
                        {account.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {account.type === "student"
                          ? "Studentsky ucet"
                          : account.type === "savings"
                            ? "Sporiaci ucet"
                            : "Bezny ucet"}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-card-foreground">
                    {balanceVisible
                      ? formatCurrency(account.balance)
                      : "****,** \u20AC"}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Posledne transakcie</h2>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-primary" asChild>
            <Link href="/accounts/acc-1">Vsetky</Link>
          </Button>
        </div>
        <Card>
          <CardContent className="divide-y divide-border p-0">
            {recentTransactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full",
                      txn.type === "incoming"
                        ? "bg-success/10"
                        : "bg-muted"
                    )}
                  >
                    {txn.type === "incoming" ? (
                      <ArrowDownLeft className="h-4 w-4 text-success" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {txn.counterparty}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateShort(txn.date)}
                    </p>
                  </div>
                </div>
                <p
                  className={cn(
                    "text-sm font-semibold",
                    txn.type === "incoming"
                      ? "text-success"
                      : "text-card-foreground"
                  )}
                >
                  {txn.type === "incoming" ? "+" : ""}
                  {formatCurrency(txn.amount)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
