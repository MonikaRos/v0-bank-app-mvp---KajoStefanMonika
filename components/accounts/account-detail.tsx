"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockAccounts, mockTransactions } from "@/lib/mock-data"
import { formatCurrency, formatDate, formatIban } from "@/lib/format"
import { ErrorState, EmptyState } from "@/components/state-views"
import { PinDialog } from "@/components/pin-dialog"
import {
  ArrowUpRight,
  ArrowDownLeft,
  Copy,
  Snowflake,
  Settings,
  Inbox,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

export function AccountDetail({ accountId }: { accountId: string }) {
  const [pinOpen, setPinOpen] = useState(false)
  const account = mockAccounts.find((a) => a.id === accountId)
  const transactions = mockTransactions.filter((t) => t.accountId === accountId)

  if (!account) {
    return <ErrorState title="Ucet nebol najdeny" description="Zadany ucet neexistuje." />
  }

  const copyIban = () => {
    navigator.clipboard.writeText(account.iban.replace(/\s/g, ""))
    toast.success("IBAN bol skopirovany")
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Account Info Card */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                {account.type === "student"
                  ? "Studentsky ucet"
                  : account.type === "savings"
                    ? "Sporiaci ucet"
                    : "Bezny ucet"}
              </p>
              <h2 className="mt-0.5 text-xl font-bold text-card-foreground">
                {account.name}
              </h2>
            </div>
            <Badge
              variant={account.isActive ? "default" : "secondary"}
              className={
                account.isActive
                  ? "bg-success/10 text-success hover:bg-success/10"
                  : ""
              }
            >
              {account.isActive ? "Aktivny" : "Neaktivny"}
            </Badge>
          </div>

          <p className="mt-4 text-3xl font-bold text-card-foreground">
            {formatCurrency(account.balance)}
          </p>

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-muted p-3">
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">IBAN</p>
              <p className="text-xs font-mono text-card-foreground">
                {formatIban(account.iban)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={copyIban}
              aria-label="Kopirovat IBAN"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          {/* Account Actions */}
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setPinOpen(true)}
            >
              <Snowflake className="mr-1.5 h-4 w-4" />
              Zmrazit
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Settings className="mr-1.5 h-4 w-4" />
              Nastavenia
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Tabs defaultValue="all">
        <TabsList className="w-full">
          <TabsTrigger value="all" className="flex-1">
            Vsetky
          </TabsTrigger>
          <TabsTrigger value="incoming" className="flex-1">
            Prichadzajuce
          </TabsTrigger>
          <TabsTrigger value="outgoing" className="flex-1">
            Odchadzajuce
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <TransactionList transactions={transactions} />
        </TabsContent>
        <TabsContent value="incoming">
          <TransactionList
            transactions={transactions.filter((t) => t.type === "incoming")}
          />
        </TabsContent>
        <TabsContent value="outgoing">
          <TransactionList
            transactions={transactions.filter((t) => t.type === "outgoing")}
          />
        </TabsContent>
      </Tabs>

      <PinDialog
        open={pinOpen}
        onOpenChange={setPinOpen}
        title="Zmrazit ucet"
        description="Pre zmrazenie uctu zadajte PIN."
        onConfirm={() => toast.success("Ucet bol zmrazeny")}
      />
    </div>
  )
}

function TransactionList({
  transactions,
}: {
  transactions: typeof mockTransactions
}) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="Ziadne transakcie"
        description="V tejto kategorii nemame ziadne transakcie."
      />
    )
  }

  return (
    <Card className="mt-2">
      <CardContent className="divide-y divide-border p-0">
        {transactions.map((txn) => (
          <div
            key={txn.id}
            className="flex items-center justify-between px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full",
                  txn.type === "incoming" ? "bg-success/10" : "bg-muted"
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
                  {txn.description} &middot; {formatDate(txn.date)}
                </p>
              </div>
            </div>
            <div className="text-right">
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
              <p className="text-xs text-muted-foreground">{txn.category}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
