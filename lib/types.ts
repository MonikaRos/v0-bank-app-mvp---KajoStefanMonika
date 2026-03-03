// Core banking entities

export interface Account {
  id: string
  name: string
  iban: string
  balance: number
  currency: string
  type: "checking" | "savings" | "student"
  isActive: boolean
  createdAt: string
}

export interface Transaction {
  id: string
  accountId: string
  amount: number
  currency: string
  type: "incoming" | "outgoing"
  category: string
  description: string
  counterparty: string
  date: string
  status: "completed" | "pending" | "failed"
}

export interface Card {
  id: string
  accountId: string
  cardNumber: string
  holderName: string
  expiryDate: string
  type: "physical" | "virtual"
  brand: "visa" | "mastercard"
  status: "active" | "frozen" | "blocked" | "expired"
  dailyLimit: number
  monthlyLimit: number
  contactless: boolean
  onlinePayments: boolean
}

export interface PaymentRecipient {
  id: string
  name: string
  iban: string
  bankName: string
  isFavorite: boolean
  lastUsed: string
}

export interface PaymentTemplate {
  id: string
  name: string
  recipientId: string
  amount: number
  currency: string
  description: string
}

export interface MoneyRequest {
  id: string
  fromName: string
  amount: number
  currency: string
  description: string
  status: "pending" | "accepted" | "rejected"
  createdAt: string
}

export interface Product {
  id: string
  name: string
  type: "term_deposit" | "savings_account" | "student_loan" | "insurance"
  description: string
  interestRate: number
  minAmount: number
  maxAmount: number
  duration: string
  isActive: boolean
}

export interface UserProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  avatar: string
  dateOfBirth: string
  address: string
  notificationsEnabled: boolean
  biometricEnabled: boolean
  language: "sk" | "en"
}
