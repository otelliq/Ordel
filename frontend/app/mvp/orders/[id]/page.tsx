"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Package,
  Download,
  MessageCircle,
  User,
  Home,
  Copy,
  Truck,
  Calendar,
  DollarSign,
  StickyNote,
  History,
  Printer,
  Edit,
  AlertCircle,
  CreditCard,
} from "lucide-react"
import { mockOrders, type OrderStatus } from "@/components/mvp/mock-data"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/mvp/toast"
import Link from "next/link"

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string
  const { addToast } = useToast()

  const order = mockOrders.find((o) => o.id === orderId)
  const [status, setStatus] = useState<OrderStatus>(order?.status || "pending")
  const [isUpdating, setIsUpdating] = useState(false)
  const [notes, setNotes] = useState("")
  const [orderNotes, setOrderNotes] = useState<Array<{ text: string; timestamp: Date }>>([])
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "paid" | "cod">("cod")

  if (!order) {
    return (
      <div className="p-6 lg:p-8">
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">Order not found</p>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
        </Card>
      </div>
    )
  }

  // Find related orders from same customer
  const relatedOrders = mockOrders.filter(
    (o) => o.phone === order.phone && o.id !== order.id
  ).slice(0, 3)

  // Calculate delivery estimate
  const orderDate = new Date(order.createdAt)
  const estimatedDelivery = new Date(orderDate)
  estimatedDelivery.setDate(estimatedDelivery.getDate() + (order.city === "Casablanca" ? 2 : 3))

  // Delivery cost
  const deliveryFee = order.city === "Casablanca" ? 25 : 35
  const subtotal = order.total - deliveryFee

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    addToast({
      type: 'success',
      message: `${label} copied to clipboard`,
      duration: 2000
    })
  }

  const addNote = () => {
    if (notes.trim()) {
      setOrderNotes([...orderNotes, { text: notes, timestamp: new Date() }])
      setNotes("")
      addToast({
        type: 'success',
        message: 'Note added successfully',
        duration: 2000
      })
    }
  }

  const timeline = [
    {
      status: "pending",
      label: "Order Received",
      time: order.createdAt,
      icon: MessageCircle,
      active: true,
    },
    {
      status: "confirmed",
      label: "Confirmed",
      time: status !== "pending" ? order.createdAt : null,
      icon: CheckCircle2,
      active: status === "confirmed" || status === "delivered",
    },
    {
      status: "delivered",
      label: "Delivered",
      time: status === "delivered" ? order.createdAt : null,
      icon: Package,
      active: status === "delivered",
    },
  ]

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => router.back()}
          className="rounded-full shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-foreground">Order Details</h1>
            <div className={cn(
              "px-3 py-1 rounded-full text-xs font-medium",
              status === "pending" ? "bg-yellow-500/20 text-yellow-600" :
              status === "confirmed" ? "bg-blue-500/20 text-blue-600" :
              "bg-green-500/20 text-green-600"
            )}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono">{order.id}</span>
            <span>•</span>
            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            <span>•</span>
            <span className="capitalize">{order.source}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="rounded-full"
            onClick={() => window.print()}
          >
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" className="rounded-full">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Customer Information
              </span>
              {relatedOrders.length > 0 && (
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                  {relatedOrders.length} previous order{relatedOrders.length > 1 ? 's' : ''}
                </span>
              )}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">Name</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground truncate">{order.customer}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => copyToClipboard(order.customer, "Customer name")}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">Phone</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-mono font-semibold text-foreground">{order.phone}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => copyToClipboard(order.phone, "Phone number")}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">City</p>
                  <p className="text-sm font-semibold text-foreground">{order.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">Address</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground truncate">{order.address}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0"
                      onClick={() => copyToClipboard(`${order.address}, ${order.city}`, "Address")}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Order Items
              </span>
              {status === "pending" && (
                <Button variant="ghost" size="sm" className="text-xs">
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
              )}
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border hover:border-primary/50 hover:shadow-md cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.product}</p>
                    <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">×{item.qty}</p>
                    <p className="text-sm text-muted-foreground">{item.price} MAD</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground font-medium">{subtotal} MAD</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  Delivery Fee ({order.city})
                </span>
                <span className="text-foreground font-medium">{deliveryFee} MAD</span>
              </div>
              <div className="flex items-center justify-between text-lg font-bold pt-2 border-t border-border">
                <span className="text-foreground">Total</span>
                <span className="text-primary">{order.total} MAD</span>
              </div>
            </div>
          </Card>

          {/* Delivery Information */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Delivery Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Calendar className="w-5 h-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Estimated Delivery</p>
                  <p className="text-sm font-semibold text-foreground">
                    {estimatedDelivery.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {order.city === "Casablanca" ? "2-3" : "3-4"} business days
                  </p>
                </div>
              </div>
              
              {status !== "pending" && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <Package className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Courier Service</p>
                    <p className="text-sm font-semibold text-foreground">Amana Express</p>
                    <p className="text-xs text-blue-600 font-mono mt-1">TRK-{order.id.slice(-4)}-MA</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Payment Information */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Payment Information
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Payment Method</span>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as any)}
                  className={cn(
                    "text-xs font-medium px-3 py-1.5 rounded-lg border cursor-pointer",
                    paymentStatus === "paid" 
                      ? "bg-green-500/20 border-green-500/30 text-green-600"
                      : paymentStatus === "cod"
                      ? "bg-blue-500/20 border-blue-500/30 text-blue-600"
                      : "bg-yellow-500/20 border-yellow-500/30 text-yellow-600"
                  )}
                >
                  <option value="cod">Cash on Delivery</option>
                  <option value="paid">Paid Online</option>
                  <option value="pending">Payment Pending</option>
                </select>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm font-medium text-foreground">Amount to Collect</span>
                <span className="text-lg font-bold text-primary">{order.total} MAD</span>
              </div>
            </div>
          </Card>

          {/* Order Notes */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <StickyNote className="w-5 h-5 text-primary" />
              Internal Notes
            </h2>
            
            <div className="space-y-3 mb-4">
              <AnimatePresence>
                {orderNotes.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No notes yet. Add your first note below.
                  </p>
                ) : (
                  orderNotes.map((note, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3 rounded-lg bg-muted/50 border border-border"
                    >
                      <p className="text-sm text-foreground">{note.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {note.timestamp.toLocaleString()}
                      </p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Add a note..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addNote()}
                className="flex-1"
              />
              <Button onClick={addNote} disabled={!notes.trim()}>
                Add
              </Button>
            </div>
          </Card>

          {/* Raw Message Preview */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
              Original WhatsApp Message
            </h2>
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-2xl rounded-tl-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-sm">
                  👤
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">WhatsApp • {new Date(order.createdAt).toLocaleTimeString()}</p>
                </div>
              </div>
              <p className="text-sm text-foreground whitespace-pre-line font-mono">
                {`Salam, ana ${order.customer}\nbghit:\n${order.items.map(i => `${i.qty} ${i.product} size ${i.size}`).join('\n')}\nLivraison l ${order.city}, ${order.address}\n${order.phone}`}
              </p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                <p className="text-xs font-medium text-green-600">98% Confidence</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30">
                <p className="text-xs font-medium text-blue-600">Darija Detected</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Order Status
            </h3>
            <motion.select
              value={status}
              onChange={(e) => {
                const newStatus = e.target.value as OrderStatus;
                setIsUpdating(true);
                setTimeout(() => {
                  setStatus(newStatus);
                  setIsUpdating(false);
                  addToast({
                    type: 'success',
                    message: `Order status updated to ${newStatus}`,
                    duration: 2000
                  });
                }, 300);
              }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full px-4 py-3 rounded-lg border text-sm font-medium appearance-none cursor-pointer transition-all hover:shadow-md",
                status === "pending"
                  ? "bg-yellow-500/20 border-yellow-500/30 text-yellow-600"
                  : status === "confirmed"
                  ? "bg-blue-500/20 border-blue-500/30 text-blue-600"
                  : "bg-green-500/20 border-green-500/30 text-green-600"
              )}
            >
              <option value="pending">⏱️ Pending</option>
              <option value="confirmed">✓ Confirmed</option>
              <option value="delivered">📦 Delivered</option>
            </motion.select>
          </Card>

          {/* Timeline */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Order Timeline
            </h3>
            <div className="space-y-4">
              {timeline.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={item.status} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                          item.active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      {idx < timeline.length - 1 && (
                        <div
                          className={cn(
                            "w-0.5 h-8 my-1",
                            item.active ? "bg-primary" : "bg-border"
                          )}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          item.active ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {item.label}
                      </p>
                      {item.time && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(item.time).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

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
              <Button className="w-full justify-start group hover:bg-primary hover:text-primary-foreground transition-all" variant="outline">
                <Download className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                Download Receipt
              </Button>
            </div>
          </Card>

          {/* Order Activity Log */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
              <History className="w-4 h-4" />
              Activity Log
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2 pb-3 border-b border-border">
                <Clock className="w-3 h-3 text-muted-foreground mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-foreground font-medium">Order created</p>
                  <p className="text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              {status !== "pending" && (
                <div className="flex items-start gap-2 pb-3 border-b border-border">
                  <CheckCircle2 className="w-3 h-3 text-blue-600 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium">Order confirmed</p>
                    <p className="text-muted-foreground">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
              {status === "delivered" && (
                <div className="flex items-start gap-2">
                  <Package className="w-3 h-3 text-green-600 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium">Order delivered</p>
                    <p className="text-muted-foreground">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Related Orders Section */}
      {relatedOrders.length > 0 && (
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Previous Orders from {order.customer}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Customer history: {relatedOrders.length} previous order{relatedOrders.length > 1 ? 's' : ''}
            </p>
          </div>
          <div className="divide-y divide-border">
            {relatedOrders.map((relatedOrder, idx) => (
              <motion.div
                key={relatedOrder.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-5 hover:bg-muted/50 transition-all"
              >
                <Link href={`/mvp/orders/${relatedOrder.id}`} className="flex items-center justify-between gap-4 group">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono text-sm text-primary font-semibold group-hover:underline">
                          {relatedOrder.id}
                        </span>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-full text-xs font-medium",
                            relatedOrder.status === "pending"
                              ? "bg-yellow-500/20 text-yellow-600"
                              : relatedOrder.status === "confirmed"
                              ? "bg-blue-500/20 text-blue-600"
                              : "bg-green-500/20 text-green-600"
                          )}
                        >
                          {relatedOrder.status}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">
                        {relatedOrder.items.length} item{relatedOrder.items.length > 1 ? "s" : ""} • {relatedOrder.total} MAD
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(relatedOrder.createdAt).toLocaleDateString()} at {new Date(relatedOrder.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
