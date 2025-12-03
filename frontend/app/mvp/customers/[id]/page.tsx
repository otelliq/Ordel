"use client"

import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ShoppingBag,
  TrendingUp,
  Star,
  MessageCircle,
  Package,
  DollarSign,
} from "lucide-react"
import { mockCustomers, mockOrders } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function CustomerProfilePage() {
  const params = useParams()
  const router = useRouter()
  const customerId = params.id as string

  const customer = mockCustomers.find((c) => c.id === customerId)
  const customerOrders = mockOrders.filter((o) => o.phone === customer?.phone)

  if (!customer) {
    return (
      <div className="p-6 lg:p-8">
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">Customer not found</p>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
        </Card>
      </div>
    )
  }

  const avgOrderValue = customer.totalSpent / customer.totalOrders
  const favoriteProducts = customerOrders
    .flatMap((o) => o.items)
    .reduce((acc, item) => {
      acc[item.product] = (acc[item.product] || 0) + item.qty
      return acc
    }, {} as Record<string, number>)

  const topProducts = Object.entries(favoriteProducts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => router.back()}
          className="rounded-full"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-foreground">{customer.name}</h1>
            {customer.status === "vip" && (
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-600">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="text-sm font-medium">VIP Customer</span>
              </div>
            )}
            {customer.status === "active" && (
              <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-600 text-sm font-medium">
                Active
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Customer since {new Date(customer.joinedAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-foreground">{customer.totalOrders}</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-foreground">{customer.totalSpent} MAD</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Order Value</p>
              <p className="text-2xl font-bold text-foreground">{Math.round(avgOrderValue)} MAD</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Last Order</p>
              <p className="text-sm font-bold text-foreground">
                {new Date(customer.lastOrderAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Phone</p>
                  <p className="text-sm font-mono font-semibold text-foreground">{customer.phone}</p>
                </div>
              </div>

              {customer.email && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">Email</p>
                    <p className="text-sm font-semibold text-foreground truncate">{customer.email}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">City</p>
                  <p className="text-sm font-semibold text-foreground">{customer.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Member Since</p>
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(customer.joinedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Order History */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">Order History</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {customerOrders.length} total order{customerOrders.length > 1 ? "s" : ""}
              </p>
            </div>
            <div className="divide-y divide-border">
              {customerOrders.map((order, idx) => (
                <Link key={order.id} href={`/mvp/orders/${order.id}`}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="p-5 hover:bg-muted/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                          <Package className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-sm text-primary font-semibold group-hover:underline">
                              {order.id}
                            </span>
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-full text-xs font-medium",
                                order.status === "pending"
                                  ? "bg-yellow-500/20 text-yellow-600"
                                  : order.status === "confirmed"
                                  ? "bg-blue-500/20 text-blue-600"
                                  : "bg-green-500/20 text-green-600"
                              )}
                            >
                              {order.status}
                            </span>
                          </div>
                          <p className="text-sm text-foreground">
                            {order.items.length} item{order.items.length > 1 ? "s" : ""} • {order.total} MAD
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(order.createdAt).toLocaleDateString()} at{" "}
                            {new Date(order.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                      <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Button className="w-full justify-start group hover:bg-primary hover:text-primary-foreground transition-all" variant="outline">
                <Phone className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Call Customer
              </Button>
              <Button className="w-full justify-start group hover:bg-primary hover:text-primary-foreground transition-all" variant="outline">
                <MessageCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Send WhatsApp
              </Button>
              {customer.email && (
                <Button className="w-full justify-start group hover:bg-primary hover:text-primary-foreground transition-all" variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
              )}
            </div>
          </Card>

          {/* Favorite Products */}
          {topProducts.length > 0 && (
            <Card className="p-6">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Top Products
              </h3>
              <div className="space-y-3">
                {topProducts.map(([product, qty], idx) => (
                  <div
                    key={product}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{product}</p>
                        <p className="text-xs text-muted-foreground">{qty} purchased</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Customer Insights */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Insights
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Order Frequency</span>
                <span className="font-medium text-foreground">
                  {(customer.totalOrders / Math.max(1, Math.ceil((new Date().getTime() - new Date(customer.joinedAt).getTime()) / (1000 * 60 * 60 * 24 * 30)))).toFixed(1)}/month
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Preferred Source</span>
                <span className="font-medium text-foreground capitalize">
                  {customerOrders[0]?.source || "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Delivery City</span>
                <span className="font-medium text-foreground">{customer.city}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
