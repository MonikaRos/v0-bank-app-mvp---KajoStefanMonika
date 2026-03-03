"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Landmark,
  ArrowLeftRight,
  CreditCard,
  ShoppingBag,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/accounts", label: "Ucty", icon: Landmark },
  { href: "/payments", label: "Platby", icon: ArrowLeftRight },
  { href: "/cards", label: "Karty", icon: CreditCard },
  { href: "/products", label: "Produkty", icon: ShoppingBag },
  { href: "/profile", label: "Profil", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card"
      role="navigation"
      aria-label="Hlavna navigacia"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center px-3 py-1.5 text-xs transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon
                className={cn("mb-1 h-5 w-5", isActive && "stroke-[2.5]")}
              />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
      {/* Safe area padding for mobile devices */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  )
}
