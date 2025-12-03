"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  Package,
  Users,
  MessageCircle,
  Download,
  FileSpreadsheet,
  Loader2,
} from "lucide-react"
import { insightStats, mockOrders, mockProducts, mockCustomers } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import Link from "next/link"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts"
import { useToast } from "@/components/mvp/toast"

export default function DashboardPage() {
  const [isExporting, setIsExporting] = useState(false)
  const { addToast } = useToast()
  const recentOrders = mockOrders.slice(0, 5)
  
  const statusCounts = {
    pending: mockOrders.filter(o => o.status === "pending").length,
    confirmed: mockOrders.filter(o => o.status === "confirmed").length,
    delivered: mockOrders.filter(o => o.status === "delivered").length,
  }

  // Revenue trends (last 7 days)
  const revenueTrends = [
    { date: "Mon", revenue: 2400, orders: 12 },
    { date: "Tue", revenue: 1398, orders: 8 },
    { date: "Wed", revenue: 9800, orders: 15 },
    { date: "Thu", revenue: 3908, orders: 10 },
    { date: "Fri", revenue: 4800, orders: 18 },
    { date: "Sat", revenue: 3800, orders: 14 },
    { date: "Sun", revenue: 4300, orders: 11 },
  ]

  // Top products by sales
  const topProducts = mockProducts.map(product => {
    const totalSold = mockOrders.reduce((total, order) => {
      const item = order.items.find(i => i.product === product.name)
      return total + (item?.qty || 0)
    }, 0)
    return { name: product.name.substring(0, 15), sold: totalSold }
  }).sort((a, b) => b.sold - a.sold).slice(0, 5)

  // Customer segments
  const customerSegments = [
    { name: "VIP", value: mockCustomers.filter(c => c.status === "vip").length, color: "#f59e0b" },
    { name: "Regular", value: mockCustomers.filter(c => c.status === "active" && c.totalOrders > 3).length, color: "#3b82f6" },
    { name: "New", value: mockCustomers.filter(c => c.totalOrders <= 3).length, color: "#10b981" },
  ]

  // Export handlers
  const handleExportCSV = async (type: "orders" | "products") => {
    setIsExporting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const data = type === "orders" ? mockOrders : mockProducts
      const headers = type === "orders" 
        ? ["ID", "Customer", "City", "Total", "Status", "Created At"]
        : ["ID", "Name", "Brand", "Category", "Price", "Stock"]
      
      const csvContent = [
        headers.join(","),
        ...data.map(item => {
          if (type === "orders") {
            const order = item as typeof mockOrders[0]
            return [order.id, order.customer, order.city, order.total, order.status, order.createdAt].join(",")
          } else {
            const product = item as typeof mockProducts[0]
            return [product.id, product.name, product.brand, product.category, product.price, product.stock].join(",")
          }
        })
      ].join("\n")
      
      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${type}-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
      URL.revokeObjectURL(url)
      
      addToast({ type: "success", message: `${type.charAt(0).toUpperCase() + type.slice(1)} exported successfully!` })
    } catch (error) {
      addToast({ type: "error", message: "Export failed" })
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            onClick={() => handleExportCSV("orders")} 
            disabled={isExporting}
            variant="outline"
            size="sm"
            className="rounded-full group"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <FileSpreadsheet className="w-4 h-4 mr-2 group-hover:animate-bounce" />
            )}
            Orders
          </Button>
          <Button 
            onClick={() => handleExportCSV("products")} 
            disabled={isExporting}
            size="sm"
            className="rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all group"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
            )}
            Products
          </Button>
        </div>
      </div>

      {/* Insight Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {insightStats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <Card className="p-4 md:p-5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-primary group-hover:scale-110 transition-transform" />
                </div>
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 md:w-4 md:h-4 text-red-600" />
                )}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-xl md:text-2xl font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <Link href="/mvp/orders?status=pending">
          <Card className="p-4 md:p-5 flex items-center gap-3 md:gap-4 hover:shadow-md transition-all duration-200 cursor-pointer group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-yellow-500/20 flex items-center justify-center group-hover:bg-yellow-500/30 group-hover:scale-110 transition-all shrink-0">
              <Clock className="w-5 h-5 md:w-6 md:h-6 text-yellow-600 group-hover:animate-pulse" />
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-foreground group-hover:scale-105 transition-transform">{statusCounts.pending}</p>
              <p className="text-xs md:text-sm text-muted-foreground">Pending Orders</p>
            </div>
          </Card>
        </Link>

        <Link href="/mvp/orders?status=confirmed">
          <Card className="p-4 md:p-5 flex items-center gap-3 md:gap-4 hover:shadow-md transition-all duration-200 cursor-pointer group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 group-hover:scale-110 transition-all shrink-0">
              <Package className="w-5 h-5 md:w-6 md:h-6 text-blue-600 group-hover:animate-bounce" />
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-foreground group-hover:scale-105 transition-transform">{statusCounts.confirmed}</p>
              <p className="text-xs md:text-sm text-muted-foreground">Ready to Ship</p>
            </div>
          </Card>
        </Link>

        <Link href="/mvp/orders?status=delivered">
          <Card className="p-4 md:p-5 flex items-center gap-3 md:gap-4 hover:shadow-md transition-all duration-200 cursor-pointer group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 group-hover:scale-110 transition-all shrink-0">
              <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-green-600 group-hover:animate-pulse" />
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-foreground group-hover:scale-105 transition-transform">{statusCounts.delivered}</p>
              <p className="text-xs md:text-sm text-muted-foreground">Delivered</p>
            </div>
          </Card>
        </Link>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Revenue Trends */}
        <Card className="p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            Revenue Trends
          </h3>
          <div className="w-full h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrends}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#1f2937", 
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f9fafb"
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Products */}
        <Card className="p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Package className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            Top Products
          </h3>
          <div className="w-full h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts}>
                <defs>
                  <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#059669" stopOpacity={1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#1f2937", 
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f9fafb"
                  }}
                />
                <Bar dataKey="sold" fill="url(#colorBar)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Customer Segments & Orders Over Time */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Customer Segments */}
        <Card className="p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            Customer Segments
          </h3>
          <div className="w-full h-[200px] md:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerSegments}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={window.innerWidth < 768 ? 60 : 80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {customerSegments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 md:mt-4 space-y-2">
            {customerSegments.map((segment) => (
              <div key={segment.name} className="flex items-center justify-between text-xs md:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
                  <span className="text-foreground">{segment.name}</span>
                </div>
                <span className="text-muted-foreground">{segment.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Orders Over Time */}
        <Card className="p-4 md:p-6 lg:col-span-2">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            Daily Orders
          </h3>
          <div className="w-full h-[200px] md:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrends}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis dataKey="date" stroke="#9ca3af" fontSize={11} />
                <YAxis stroke="#9ca3af" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#1f2937", 
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f9fafb"
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorOrders)"
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 5, stroke: "#1e40af" }}
                  activeDot={{ r: 7, fill: "#60a5fa" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="overflow-hidden">
        <div className="p-4 md:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base md:text-lg font-bold text-foreground">Recent Orders</h2>
            <p className="text-xs md:text-sm text-muted-foreground">Latest orders from WhatsApp</p>
          </div>
          <Link href="/mvp/orders">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>

        <div className="divide-y divide-border">
          {recentOrders.map((order, idx) => (
            <Link key={order.id} href={`/mvp/orders/${order.id}`}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-4 md:p-5 hover:bg-muted/50 hover:border-l-4 hover:border-primary transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start sm:items-center justify-between gap-3 md:gap-4">
                  <div className="flex items-start sm:items-center gap-3 md:gap-4 flex-1 min-w-0">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono text-xs md:text-sm text-primary hover:underline font-semibold">
                          {order.id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            order.status === "pending"
                              ? "bg-yellow-500/20 text-yellow-600"
                              : order.status === "confirmed"
                              ? "bg-blue-500/20 text-blue-600"
                              : "bg-green-500/20 text-green-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-foreground font-medium truncate">
                        {order.customer} • {order.city}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} item{order.items.length > 1 ? "s" : ""} • {order.total} MAD
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    <span className="text-xs text-primary hover:underline font-medium">
                      View
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </Card>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4">Order Sources</h3>
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded bg-green-500/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
                </div>
                <span className="text-xs md:text-sm font-medium text-foreground">WhatsApp</span>
              </div>
              <div className="text-right">
                <p className="text-xs md:text-sm font-bold text-foreground">78%</p>
                <p className="text-xs text-muted-foreground">Primary</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded bg-pink-500/20 flex items-center justify-center shrink-0">
                  <Package className="w-3 h-3 md:w-4 md:h-4 text-pink-600" />
                </div>
                <span className="text-xs md:text-sm font-medium text-foreground">Instagram</span>
              </div>
              <div className="text-right">
                <p className="text-xs md:text-sm font-bold text-foreground">18%</p>
                <p className="text-xs text-muted-foreground">Secondary</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Users className="w-3 h-3 md:w-4 md:h-4 text-blue-600" />
                </div>
                <span className="text-xs md:text-sm font-medium text-foreground">Manual</span>
              </div>
              <div className="text-right">
                <p className="text-xs md:text-sm font-bold text-foreground">4%</p>
                <p className="text-xs text-muted-foreground">Fallback</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-foreground mb-3 md:mb-4">Top Cities</h3>
          <div className="space-y-3 md:space-y-4">
            {[
              { city: "Casablanca", orders: 156, percentage: 45 },
              { city: "Rabat", orders: 98, percentage: 28 },
              { city: "Marrakech", orders: 67, percentage: 19 },
              { city: "Tangier", orders: 28, percentage: 8 },
            ].map((item) => (
              <div key={item.city}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs md:text-sm font-medium text-foreground">{item.city}</span>
                  <span className="text-xs md:text-sm text-muted-foreground">{item.orders} orders</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
