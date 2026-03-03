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
import { mockRecipients } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { toast } from "sonner"
import { Check, ArrowDownLeft } from "lucide-react"

export function RequestMoney() {
  const [recipientId, setRecipientId] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [sent, setSent] = useState(false)

  const selectedRecipient = mockRecipients.find((r) => r.id === recipientId)
  const amountNum = parseFloat(amount)
  const isValid = recipientId && amountNum > 0

  const handleSend = () => {
    if (!isValid) return
    setSent(true)
    toast.success("Ziadost o peniaze bola odoslana")
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h2 className="mb-1 text-lg font-semibold text-foreground">
          Ziadost odoslana
        </h2>
        <p className="mb-2 text-2xl font-bold text-foreground">
          {formatCurrency(amountNum)}
        </p>
        <p className="mb-6 text-sm text-muted-foreground">
          {"od "}{selectedRecipient?.name}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setSent(false)
            setAmount("")
            setDescription("")
            setRecipientId("")
          }}
        >
          Nova ziadost
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="from" className="text-sm">
              Od koho
            </Label>
            <Select value={recipientId} onValueChange={setRecipientId}>
              <SelectTrigger id="from">
                <SelectValue placeholder="Vyberte osobu" />
              </SelectTrigger>
              <SelectContent>
                {mockRecipients.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="req-amount" className="text-sm">
              Suma
            </Label>
            <div className="relative">
              <Input
                id="req-amount"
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
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="req-desc" className="text-sm">
              Dovod
            </Label>
            <Input
              id="req-desc"
              placeholder="Napr. Spolocna vecera"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Button
        size="lg"
        disabled={!isValid}
        onClick={handleSend}
        className="w-full"
      >
        <ArrowDownLeft className="mr-2 h-5 w-5" />
        Odoslat ziadost
      </Button>
    </div>
  )
}
