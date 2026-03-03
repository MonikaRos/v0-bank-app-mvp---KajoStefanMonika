"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PinDialog } from "@/components/pin-dialog"
import { mockRecipients, mockAccounts } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { toast } from "sonner"
import { Check, ArrowUpRight } from "lucide-react"

export function SendPaymentForm() {
  const [recipientId, setRecipientId] = useState("")
  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")
  const [pinOpen, setPinOpen] = useState(false)
  const [sent, setSent] = useState(false)

  const selectedRecipient = mockRecipients.find((r) => r.id === recipientId)
  const account = mockAccounts[0]
  const amountNum = parseFloat(amount)
  const isValid =
    recipientId && amountNum > 0 && amountNum <= account.balance

  const handleSend = () => {
    if (!isValid) return
    setPinOpen(true)
  }

  const handleConfirm = () => {
    setSent(true)
    toast.success(`${formatCurrency(amountNum)} odoslanych pre ${selectedRecipient?.name}`)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h2 className="mb-1 text-lg font-semibold text-foreground">
          Platba odoslana
        </h2>
        <p className="mb-2 text-2xl font-bold text-foreground">
          {formatCurrency(amountNum)}
        </p>
        <p className="mb-6 text-sm text-muted-foreground">
          {"pre "}{selectedRecipient?.name}
        </p>
        <Button variant="outline" onClick={() => { setSent(false); setAmount(""); setNote(""); setRecipientId("") }}>
          Odoslat dalsiu platbu
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          {/* From Account */}
          <div className="rounded-lg bg-muted p-3">
            <p className="text-xs text-muted-foreground">Z uctu</p>
            <p className="text-sm font-medium text-foreground">
              {account.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {"Zostatok: "}{formatCurrency(account.balance)}
            </p>
          </div>

          {/* Recipient */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="recipient" className="text-sm">
              Prijemca
            </Label>
            <Select value={recipientId} onValueChange={setRecipientId}>
              <SelectTrigger id="recipient">
                <SelectValue placeholder="Vyberte prijemcu" />
              </SelectTrigger>
              <SelectContent>
                {mockRecipients.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name} - {r.bankName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="amount" className="text-sm">
              Suma
            </Label>
            <div className="relative">
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pr-12 text-lg font-semibold"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                EUR
              </span>
            </div>
            {amountNum > account.balance && (
              <p className="text-xs text-destructive">Nedostatocny zostatok</p>
            )}
          </div>

          {/* Note */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="note" className="text-sm">
              {"Poznamka (volitelne)"}
            </Label>
            <Input
              id="note"
              placeholder="Napr. Vecera, najom..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {isValid && selectedRecipient && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Odoslat</p>
            <p className="text-xl font-bold text-foreground">
              {formatCurrency(amountNum)}
            </p>
            <p className="text-sm text-muted-foreground">
              {"pre "}{selectedRecipient.name}
            </p>
          </CardContent>
        </Card>
      )}

      <Button
        size="lg"
        disabled={!isValid}
        onClick={handleSend}
        className="w-full"
      >
        <ArrowUpRight className="mr-2 h-5 w-5" />
        Odoslat platbu
      </Button>

      <PinDialog
        open={pinOpen}
        onOpenChange={setPinOpen}
        title="Potvrdit platbu"
        description={`Odoslat ${amount ? formatCurrency(amountNum) : ""} pre ${selectedRecipient?.name ?? ""}`}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
