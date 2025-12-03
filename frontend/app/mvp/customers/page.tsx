"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  Filter,
  Phone,
  MapPin,
  ShoppingBag,
  Download,
  Users,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
} from "lucide-react"
import { mockCustomers } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const customers = mockCustomers

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = [
    {
      label: "Total Customers",
      value: customers.length.toString(),
      change: "+12% this month",
      trend: "up" as const,
    },
    {
      label: "VIP Customers",
      value: customers.filter((c) => c.status === "vip").length.toString(),
      change: "High value",
      trend: "up" as const,
    },
    {
      label: "Avg. Order Value",
      value: `${Math.round(
        customers.reduce((sum, c) => sum + c.totalSpent, 0) /
          customers.reduce((sum, c) => sum + c.totalOrders, 0)
      )} MAD`,
      change: "+8% increase",
      trend: "up" as const,
    },
    {
      label: "Repeat Rate",
      value: `${Math.round((customers.filter((c) => c.totalOrders > 1).length / customers.length) * 100)}%`,
      change: "Customer retention",
      trend: "up" as const,
    },
  ]

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customers</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your customer base
          </p>
        </div>
        <Button className="rounded-full shadow-lg shadow-primary/25">
          <Download className="w-4 h-4 mr-2" />
          Export Customers
        </Button>
      </div>

      {/* Stats */}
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
                  <p className="text-sm text-muted-foreground mb-1 group-hover:text-foreground transition-colors">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {stat.value}
                  </p>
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

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search customers by name, phone, email, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
            >
              <option value="all">All Status</option>
              <option value="vip">VIP</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Customers Grid */}
      {filteredCustomers.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground mb-2">No customers found</p>
          <p className="text-sm text-muted-foreground">Customers will appear here as they place orders</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCustomers.map((customer, idx) => (
            <Link key={customer.id} href={`/mvp/customers/${customer.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <Card className="p-5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 cursor-pointer group">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg shrink-0 group-hover:bg-primary/30 group-hover:scale-110 transition-all">
                      {customer.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {customer.name}
                        </h3>
                        {customer.status === "vip" && (
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground font-mono">
                        {customer.phone}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{customer.city}</span>
                    </div>
                    {customer.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-foreground truncate">{customer.email}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <ShoppingBag className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="text-foreground">
                        {customer.totalOrders} order{customer.totalOrders > 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Total Spent</p>
                        <p className="text-lg font-bold text-primary">
                          {customer.totalSpent} MAD
                        </p>
                      </div>
                      <div
                        className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          customer.status === "vip"
                            ? "bg-yellow-500/20 text-yellow-600"
                            : customer.status === "active"
                            ? "bg-green-500/20 text-green-600"
                            : "bg-gray-500/20 text-gray-600"
                        )}
                      >
                        {customer.status.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Last order: {new Date(customer.lastOrderAt).toLocaleDateString()}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      )}

      {filteredCustomers.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <p className="text-muted-foreground">No customers found</p>
          </div>
        </Card>
      )}
    </div>
  )
}
