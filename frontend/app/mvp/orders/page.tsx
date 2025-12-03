"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Download,
  Plus,
  ShoppingBag,
  Calendar,
} from "lucide-react"
import { mockOrders, insightStats, type Order, type OrderStatus } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function OrdersPage() {
  const searchParams = useSearchParams()
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  // Set status filter from URL params
  useEffect(() => {
    const status = searchParams.get('status')
    if (status && (status === 'pending' || status === 'confirmed' || status === 'delivered')) {
      setStatusFilter(status as OrderStatus)
    }
  }, [searchParams])

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30"
      case "confirmed":
        return "bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30"
      case "delivered":
        return "bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30"
    }
  }

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return Clock
      case "confirmed":
        return CheckCircle2
      case "delivered":
        return TrendingUp
    }
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.includes(searchQuery)
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    
    // Date filtering
    let matchesDate = true
    const orderDate = new Date(order.createdAt)
    if (dateFrom) {
      const fromDate = new Date(dateFrom)
      matchesDate = matchesDate && orderDate >= fromDate
    }
    if (dateTo) {
      const toDate = new Date(dateTo)
      toDate.setHours(23, 59, 59, 999) // Include the entire end date
      matchesDate = matchesDate && orderDate <= toDate
    }
    
    return matchesSearch && matchesStatus && matchesDate
  })

  const stats = [
    {
      label: "Total Orders",
      value: orders.length.toString(),
      change: "+12%",
      trend: "up" as const,
    },
    {
      label: "Pending",
      value: orders.filter((o) => o.status === "pending").length.toString(),
      change: "3 today",
      trend: "up" as const,
    },
    {
      label: "Confirmed",
      value: orders.filter((o) => o.status === "confirmed").length.toString(),
      change: "+8%",
      trend: "up" as const,
    },
    {
      label: "Delivered",
      value: orders.filter((o) => o.status === "delivered").length.toString(),
      change: "96% success",
      trend: "up" as const,
    },
  ]

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all your orders in one place
          </p>
        </div>
        <Button className="rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all group">
          <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
          New Order
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <Card className="p-5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1 group-hover:text-foreground transition-colors">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-3 h-3 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 text-red-600" />
                    )}
                    <span className="text-xs text-muted-foreground">{stat.change}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters and Search */}
      <Card className="p-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders, customers, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "all")}
                className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="delivered">Delivered</option>
              </select>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Date Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Date Range:</span>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <div className="flex items-center gap-2">
                <label htmlFor="dateFrom" className="text-xs text-muted-foreground">From:</label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-40 text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="dateTo" className="text-xs text-muted-foreground">To:</label>
                <Input
                  id="dateTo"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-40 text-sm"
                />
              </div>
              {(dateFrom || dateTo) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDateFrom("")
                    setDateTo("")
                  }}
                  className="text-xs"
                >
                  Clear dates
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="overflow-hidden border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/80 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  City
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status)
                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.005 }}
                    transition={{ duration: 0.2 }}
                    className="hover:bg-muted/50 hover:shadow-sm transition-all cursor-pointer border-l-2 border-transparent hover:border-primary"
                    onClick={() => window.location.href = `/mvp/orders/${order.id}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-primary hover:underline font-semibold">
                        {order.id}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {order.customer}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {order.phone}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {order.city}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-foreground">
                      {order.total} MAD
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="relative inline-flex items-center">
                        <StatusIcon
                          className={cn(
                            "absolute left-2 w-3 h-3 pointer-events-none",
                            order.status === "pending"
                              ? "text-yellow-600"
                              : order.status === "confirmed"
                              ? "text-blue-600"
                              : "text-green-600"
                          )}
                        />
                        <select
                          value={order.status}
                          onChange={(e) => {
                            e.stopPropagation()
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className={cn(
                            "text-xs font-medium pl-7 pr-6 py-1.5 rounded-lg border appearance-none cursor-pointer outline-none transition-all",
                            getStatusColor(order.status)
                          )}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <span className="text-primary hover:text-primary/80 font-medium">
                        View
                      </span>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground mb-2">No orders found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </Card>
    </div>
  )
}
