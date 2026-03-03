"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ShieldCheck, Delete } from "lucide-react"
import { cn } from "@/lib/utils"

interface PinDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  onConfirm: () => void
}

const PIN_LENGTH = 4
const CORRECT_PIN = "1234" // Mock PIN for demo

export function PinDialog({
  open,
  onOpenChange,
  title = "Potvrdenie PIN",
  description = "Zadajte svoj PIN pre potvrdenie akcie.",
  onConfirm,
}: PinDialogProps) {
  const [pin, setPin] = useState("")
  const [error, setError] = useState(false)
  const [success, setSuccess] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const resetState = useCallback(() => {
    setPin("")
    setError(false)
    setSuccess(false)
  }, [])

  useEffect(() => {
    if (open) {
      resetState()
    }
  }, [open, resetState])

  const handleDigit = useCallback(
    (digit: string) => {
      if (pin.length >= PIN_LENGTH) return
      const newPin = pin + digit
      setPin(newPin)
      setError(false)

      if (newPin.length === PIN_LENGTH) {
        if (newPin === CORRECT_PIN) {
          setSuccess(true)
          setTimeout(() => {
            onConfirm()
            onOpenChange(false)
          }, 500)
        } else {
          setError(true)
          setTimeout(() => {
            setPin("")
            setError(false)
          }, 800)
        }
      }
    },
    [pin, onConfirm, onOpenChange]
  )

  const handleDelete = useCallback(() => {
    setPin((prev) => prev.slice(0, -1))
    setError(false)
  }, [])

  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xs">
        <DialogHeader className="items-center text-center">
          <div
            className={cn(
              "mb-2 flex h-12 w-12 items-center justify-center rounded-full transition-colors",
              success
                ? "bg-success/10"
                : error
                  ? "bg-destructive/10"
                  : "bg-primary/10"
            )}
          >
            <ShieldCheck
              className={cn(
                "h-6 w-6 transition-colors",
                success
                  ? "text-success"
                  : error
                    ? "text-destructive"
                    : "text-primary"
              )}
            />
          </div>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {/* PIN Dots */}
        <div
          ref={containerRef}
          className="flex items-center justify-center gap-3 py-4"
          role="status"
          aria-label={`PIN zadany: ${pin.length} zo ${PIN_LENGTH} cifier`}
        >
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-3.5 w-3.5 rounded-full border-2 transition-all",
                i < pin.length
                  ? success
                    ? "border-success bg-success"
                    : error
                      ? "border-destructive bg-destructive"
                      : "border-primary bg-primary"
                  : "border-muted-foreground/30 bg-transparent"
              )}
            />
          ))}
        </div>

        {error && (
          <p className="text-center text-xs text-destructive" role="alert">
            Nespravny PIN. Skuste to znova.
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-2">
          {digits.map((digit, i) => {
            if (digit === "") return <div key={i} />
            if (digit === "del") {
              return (
                <Button
                  key={i}
                  variant="ghost"
                  className="h-14 text-lg"
                  onClick={handleDelete}
                  disabled={pin.length === 0}
                  aria-label="Vymazat"
                >
                  <Delete className="h-5 w-5" />
                </Button>
              )
            }
            return (
              <Button
                key={i}
                variant="ghost"
                className="h-14 text-lg font-medium"
                onClick={() => handleDigit(digit)}
                disabled={pin.length >= PIN_LENGTH}
              >
                {digit}
              </Button>
            )
          })}
        </div>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Demo PIN: 1234
        </p>
      </DialogContent>
    </Dialog>
  )
}
