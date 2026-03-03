"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockProducts } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/format"
import { EmptyState } from "@/components/state-views"
import {
  TrendingUp,
  Shield,
  GraduationCap,
  Landmark,
  ArrowRight,
  Percent,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

function getProductIcon(type: string) {
  switch (type) {
    case "term_deposit":
      return Landmark
    case "savings_account":
      return TrendingUp
    case "insurance":
      return Shield
    case "student_loan":
      return GraduationCap
    default:
      return Landmark
  }
}

function getProductTypeLabel(type: string) {
  switch (type) {
    case "term_deposit":
      return "Terminovany vklad"
    case "savings_account":
      return "Sporiaci ucet"
    case "insurance":
      return "Poistenie"
    case "student_loan":
      return "Studentska pozicka"
    default:
      return type
  }
}

export function ProductsCatalog() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  const deposits = mockProducts.filter((p) => p.type === "term_deposit")
  const others = mockProducts.filter((p) => p.type !== "term_deposit")

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Promo Banner */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <Percent className="h-5 w-5" />
            <span className="text-xs font-medium opacity-80">
              Aktualna ponuka
            </span>
          </div>
          <h2 className="text-lg font-bold text-balance">
            Terminovane vklady az do 4,2% p.a.
          </h2>
          <p className="mt-1 text-sm opacity-80">
            Zhodnodte svoje uspory s garantovanym urokom.
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="deposits">
        <TabsList className="w-full">
          <TabsTrigger value="deposits" className="flex-1">
            Vklady
          </TabsTrigger>
          <TabsTrigger value="others" className="flex-1">
            Dalsie produkty
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deposits" className="mt-3">
          <div className="flex flex-col gap-3">
            {deposits.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSelected={selectedProduct === product.id}
                onSelect={() =>
                  setSelectedProduct(
                    selectedProduct === product.id ? null : product.id
                  )
                }
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="others" className="mt-3">
          {others.length === 0 ? (
            <EmptyState
              title="Ziadne dalsie produkty"
              description="Momentalne nemame dalsie produkty."
            />
          ) : (
            <div className="flex flex-col gap-3">
              {others.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={selectedProduct === product.id}
                  onSelect={() =>
                    setSelectedProduct(
                      selectedProduct === product.id ? null : product.id
                    )
                  }
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ProductCard({
  product,
  isSelected,
  onSelect,
}: {
  product: (typeof mockProducts)[0]
  isSelected: boolean
  onSelect: () => void
}) {
  const Icon = getProductIcon(product.type)

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "ring-2 ring-primary"
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full",
                product.isActive ? "bg-primary/10" : "bg-muted"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  product.isActive ? "text-primary" : "text-muted-foreground"
                )}
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-card-foreground">
                {product.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {getProductTypeLabel(product.type)}
              </p>
            </div>
          </div>
          {product.interestRate > 0 && (
            <Badge
              variant="secondary"
              className="bg-success/10 text-success hover:bg-success/10"
            >
              {product.interestRate}% p.a.
            </Badge>
          )}
        </div>

        <p className="mt-2 text-xs text-muted-foreground">
          {product.description}
        </p>

        {isSelected && (
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Minimalna suma</span>
              <span className="font-medium text-card-foreground">
                {formatCurrency(product.minAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Maximalna suma</span>
              <span className="font-medium text-card-foreground">
                {formatCurrency(product.maxAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Doba trvania</span>
              <span className="font-medium text-card-foreground">
                {product.duration}
              </span>
            </div>
            <Button
              size="sm"
              className="mt-2 w-full"
              disabled={!product.isActive}
              onClick={(e) => {
                e.stopPropagation()
                toast.success("Ziadost o produkt bola odoslana")
              }}
            >
              {product.isActive ? (
                <>
                  Mat zaujem
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </>
              ) : (
                "Pripravujeme"
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
