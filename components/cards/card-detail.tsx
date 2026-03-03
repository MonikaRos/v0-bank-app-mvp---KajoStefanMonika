"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { mockCards } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { ErrorState } from "@/components/state-views"
import { PinDialog } from "@/components/pin-dialog"
import {
  Snowflake,
  Lock,
  Wifi,
  Globe,
  CreditCard,
  ShieldCheck,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

export function CardDetail({ cardId }: { cardId: string }) {
  const card = mockCards.find((c) => c.id === cardId)
  const [frozen, setFrozen] = useState(card?.status === "frozen")
  const [contactless, setContactless] = useState(card?.contactless ?? true)
  const [onlinePayments, setOnlinePayments] = useState(card?.onlinePayments ?? true)
  const [dailyLimit, setDailyLimit] = useState(card?.dailyLimit ?? 500)
  const [pinOpen, setPinOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<string>("")

  if (!card) {
    return (
      <ErrorState
        title="Karta nenajdena"
        description="Zadana karta neexistuje."
      />
    )
  }

  const confirmAction = (action: string) => {
    setPendingAction(action)
    setPinOpen(true)
  }

  const handlePinConfirm = () => {
    switch (pendingAction) {
      case "freeze":
        setFrozen(!frozen)
        toast.success(frozen ? "Karta bola odmrazena" : "Karta bola zmrazena")
        break
      case "block":
        toast.success("Karta bola zablokovana")
        break
      case "contactless":
        setContactless(!contactless)
        toast.success(
          contactless
            ? "Bezkontaktne platby vypnute"
            : "Bezkontaktne platby zapnute"
        )
        break
      case "online":
        setOnlinePayments(!onlinePayments)
        toast.success(
          onlinePayments
            ? "Online platby vypnute"
            : "Online platby zapnute"
        )
        break
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Visual Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl p-5 text-primary-foreground",
          frozen ? "opacity-60" : "",
          card.brand === "visa" ? "bg-primary" : "bg-foreground"
        )}
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-foreground/5" />
        <div className="relative">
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
          <p className="mt-6 font-mono text-lg tracking-widest">
            {card.cardNumber}
          </p>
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
          <div className="mt-3 flex items-center gap-3">
            {contactless && <Wifi className="h-4 w-4 opacity-60" />}
            <span className="text-xs font-semibold uppercase opacity-80">
              {card.brand}
            </span>
          </div>
        </div>
        {frozen && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/40">
            <div className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-card-foreground">
              <Snowflake className="h-4 w-4" />
              <span className="text-sm font-semibold">Zmrazena</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button
          variant={frozen ? "default" : "outline"}
          className="flex-1"
          onClick={() => confirmAction("freeze")}
        >
          <Snowflake className="mr-1.5 h-4 w-4" />
          {frozen ? "Odmrazit" : "Zmrazit"}
        </Button>
        <Button
          variant="outline"
          className="flex-1 text-destructive hover:text-destructive"
          onClick={() => confirmAction("block")}
        >
          <Lock className="mr-1.5 h-4 w-4" />
          Zablokovat
        </Button>
      </div>

      {/* Settings */}
      <Card>
        <CardContent className="flex flex-col gap-5 p-4">
          <h3 className="text-sm font-semibold text-card-foreground flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Nastavenia karty
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wifi className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="contactless" className="text-sm cursor-pointer">
                Bezkontaktne platby
              </Label>
            </div>
            <Switch
              id="contactless"
              checked={contactless}
              onCheckedChange={() => confirmAction("contactless")}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="online" className="text-sm cursor-pointer">
                Online platby
              </Label>
            </div>
            <Switch
              id="online"
              checked={onlinePayments}
              onCheckedChange={() => confirmAction("online")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Limits */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <h3 className="text-sm font-semibold text-card-foreground">
            Limity
          </h3>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm text-muted-foreground">
                Denny limit
              </Label>
              <span className="text-sm font-semibold text-card-foreground">
                {formatCurrency(dailyLimit)}
              </span>
            </div>
            <Slider
              value={[dailyLimit]}
              onValueChange={(v) => setDailyLimit(v[0])}
              min={50}
              max={2000}
              step={50}
              className="w-full"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>{formatCurrency(50)}</span>
              <span>{formatCurrency(2000)}</span>
            </div>
          </div>

          <div className="rounded-lg bg-muted p-3">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Mesacny limit</p>
              <p className="text-sm font-semibold text-foreground">
                {formatCurrency(card.monthlyLimit)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <PinDialog
        open={pinOpen}
        onOpenChange={setPinOpen}
        title="Potvrdenie akcie"
        description="Pre potvrdenie zmeny zadajte PIN."
        onConfirm={handlePinConfirm}
      />
    </div>
  )
}
