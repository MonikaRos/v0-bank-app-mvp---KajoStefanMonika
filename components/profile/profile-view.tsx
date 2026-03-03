"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { mockUser } from "@/lib/mock-data"
import { PinDialog } from "@/components/pin-dialog"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Bell,
  Fingerprint,
  Globe,
  ChevronRight,
  LogOut,
  Shield,
  HelpCircle,
  FileText,
  Lock,
} from "lucide-react"
import { toast } from "sonner"

export function ProfileView() {
  const [notifications, setNotifications] = useState(
    mockUser.notificationsEnabled
  )
  const [biometric, setBiometric] = useState(mockUser.biometricEnabled)
  const [pinOpen, setPinOpen] = useState(false)

  const initials = `${mockUser.firstName[0]}${mockUser.lastName[0]}`

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* User Info */}
      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-card-foreground">
              {mockUser.firstName} {mockUser.lastName}
            </h2>
            <p className="text-sm text-muted-foreground">Studentsky ucet</p>
          </div>
          <Button variant="outline" size="sm">
            Upravit
          </Button>
        </CardContent>
      </Card>

      {/* Personal Details */}
      <Card>
        <CardContent className="flex flex-col p-0">
          <h3 className="px-4 pt-4 text-sm font-semibold text-card-foreground">
            Osobne udaje
          </h3>
          <div className="flex flex-col">
            <DetailRow icon={Mail} label="Email" value={mockUser.email} />
            <DetailRow icon={Phone} label="Telefon" value={mockUser.phone} />
            <DetailRow icon={MapPin} label="Adresa" value={mockUser.address} />
            <DetailRow
              icon={Calendar}
              label="Datum narodenia"
              value={mockUser.dateOfBirth}
            />
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <h3 className="text-sm font-semibold text-card-foreground">
            Nastavenia
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="notif" className="text-sm cursor-pointer">
                Notifikacie
              </Label>
            </div>
            <Switch
              id="notif"
              checked={notifications}
              onCheckedChange={(checked) => {
                setNotifications(checked)
                toast.success(
                  checked
                    ? "Notifikacie zapnute"
                    : "Notifikacie vypnute"
                )
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Fingerprint className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="bio" className="text-sm cursor-pointer">
                Biometricke prihlasenie
              </Label>
            </div>
            <Switch
              id="bio"
              checked={biometric}
              onCheckedChange={() => {
                setPinOpen(true)
              }}
            />
          </div>

          <Separator />

          <MenuRow
            icon={Lock}
            label="Zmenit PIN"
            onClick={() => setPinOpen(true)}
          />
          <MenuRow
            icon={Globe}
            label="Jazyk"
            value={mockUser.language === "sk" ? "Slovencina" : "English"}
          />
        </CardContent>
      </Card>

      {/* Support & Legal */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <h3 className="text-sm font-semibold text-card-foreground">
            Podpora
          </h3>
          <MenuRow icon={HelpCircle} label="Centrum pomoci" />
          <MenuRow icon={Shield} label="Bezpecnost" />
          <MenuRow icon={FileText} label="Podmienky pouzitia" />
        </CardContent>
      </Card>

      {/* Logout */}
      <Button
        variant="outline"
        className="w-full text-destructive hover:text-destructive"
        onClick={() => toast.success("Odhlasenie uspesne")}
      >
        <LogOut className="mr-2 h-4 w-4" />
        Odhlasit sa
      </Button>

      <p className="pb-4 text-center text-xs text-muted-foreground">
        NovaBanka v1.0.0 (MVP)
      </p>

      <PinDialog
        open={pinOpen}
        onOpenChange={setPinOpen}
        title="Potvrdenie"
        description="Pre zmenu nastaveni zadajte PIN."
        onConfirm={() => {
          setBiometric(!biometric)
          toast.success(
            biometric
              ? "Biometricke prihlasenie vypnute"
              : "Biometricke prihlasenie zapnute"
          )
        }}
      />
    </div>
  )
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm text-card-foreground">{value}</p>
      </div>
    </div>
  )
}

function MenuRow({
  icon: Icon,
  label,
  value,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value?: string
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-lg py-0.5 text-left transition-colors hover:bg-muted/50 -mx-1 px-1"
    >
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-card-foreground">{label}</span>
      </div>
      <div className="flex items-center gap-1.5">
        {value && (
          <span className="text-xs text-muted-foreground">{value}</span>
        )}
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </button>
  )
}
