"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  Package,
  Edit,
  Trash2,
  ShoppingBag,
  TrendingUp,
  AlertCircle,
  Calendar,
  Tag,
  Box,
  DollarSign,
  CheckCircle,
  Upload,
  Link2,
} from "lucide-react"
import { mockProducts, mockOrders } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { useToast } from "@/components/mvp/toast"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string
  const { addToast } = useToast()

  const [product, setProduct] = useState(mockProducts.find((p) => p.id === productId))
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false)
  const [imageUrl, setImageUrl] = useState(product?.image || "")
  const [uploadMethod, setUploadMethod] = useState<"url" | "upload">("url")

  // Find orders that contain this product
  const productOrders = mockOrders.filter((order) =>
    order.items.some((item) => item.product === product?.name)
  )

  // Calculate total units sold
  const totalSold = productOrders.reduce((total, order) => {
    const productItem = order.items.find((item) => item.product === product?.name)
    return total + (productItem?.qty || 0)
  }, 0)

  // Calculate revenue
  const totalRevenue = productOrders.reduce((total, order) => {
    const productItem = order.items.find((item) => item.product === product?.name)
    return total + (productItem ? productItem.price * productItem.qty : 0)
  }, 0)

  if (!product) {
    return (
      <div className="p-6 lg:p-8">
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">Product not found</p>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
        </Card>
      </div>
    )
  }

  const stockPercentage = (product.stock / 50) * 100 // Assuming 50 is max stock

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveImage = () => {
    if (imageUrl && product) {
      setProduct({ ...product, image: imageUrl })
      addToast({
        type: "success",
        message: "Product image updated successfully"
      })
      setIsImageDialogOpen(false)
    }
  }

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
            <h1 className="text-2xl font-bold text-foreground">{product.name}</h1>
            <div className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
              {product.category}
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {product.brand} • {product.id}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-500/10">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Price</p>
              <p className="text-2xl font-bold text-foreground">{product.price} MAD</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center",
              product.stock > 15 ? "bg-green-500/20" : product.stock > 5 ? "bg-yellow-500/20" : "bg-red-500/20"
            )}>
              <Box className={cn(
                "w-5 h-5",
                product.stock > 15 ? "text-green-600" : product.stock > 5 ? "text-yellow-600" : "text-red-600"
              )} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">In Stock</p>
              <p className="text-2xl font-bold text-foreground">{product.stock}</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Units Sold</p>
              <p className="text-2xl font-bold text-foreground">{totalSold}</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-foreground">{totalRevenue} MAD</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Image and Details */}
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              {/* Image */}
              <div className="relative h-80 bg-muted rounded-lg overflow-hidden group/image">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <Package className="w-24 h-24 text-primary/40" />
                  </div>
                )}
                {product.stock < 10 && (
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-red-500/90 text-white text-sm font-medium flex items-center gap-2 shadow-lg">
                    <AlertCircle className="w-4 h-4" />
                    Low Stock
                  </div>
                )}
                {/* Image Upload Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    onClick={() => {
                      setImageUrl(product.image || "")
                      setIsImageDialogOpen(true)
                    }}
                    className="gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Change Image
                  </Button>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">{product.name}</h2>
                  <p className="text-lg text-muted-foreground">{product.brand}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{product.category}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">
                    Added {new Date(product.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Available Sizes</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <div
                        key={size}
                        className="px-4 py-2 rounded-lg border border-border bg-background hover:bg-primary/10 hover:border-primary/50 transition-all font-medium"
                      >
                        {size}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-3xl font-bold text-primary">{product.price} MAD</p>
                  <p className="text-sm text-muted-foreground mt-1">Price per unit</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Stock Status */}
          <Card className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Box className="w-5 h-5 text-primary" />
              Stock Status
            </h2>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Current Stock Level</span>
                  <span className="text-sm font-bold text-foreground">{product.stock} units</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      product.stock > 15
                        ? "bg-green-500"
                        : product.stock > 5
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    )}
                    style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Units Sold</p>
                    <p className="text-lg font-bold text-foreground">{totalSold}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Box className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Available</p>
                    <p className="text-lg font-bold text-foreground">{product.stock}</p>
                  </div>
                </div>
              </div>

              {product.stock < 10 && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-600">Low Stock Alert</p>
                    <p className="text-sm text-red-600/80 mt-1">
                      Consider restocking this product soon. Only {product.stock} units remaining.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Recent Orders */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">Recent Orders</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {productOrders.length} order{productOrders.length !== 1 ? "s" : ""} containing this product
              </p>
            </div>
            {productOrders.length > 0 ? (
              <div className="divide-y divide-border">
                {productOrders.slice(0, 5).map((order, idx) => {
                  const productItem = order.items.find((item) => item.product === product.name)
                  return (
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
                              <ShoppingBag className="w-5 h-5 text-primary" />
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
                                {order.customer} • Qty: {productItem?.qty} • {productItem?.price} MAD
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="p-12 text-center">
                <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground">No orders yet for this product</p>
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium text-foreground">{product.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Brand</span>
                <span className="font-medium text-foreground">{product.brand}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Sizes Available</span>
                <span className="font-medium text-foreground">{product.sizes.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Orders</span>
                <span className="font-medium text-foreground">{productOrders.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Avg per Order</span>
                <span className="font-medium text-foreground">
                  {productOrders.length > 0 ? (totalSold / productOrders.length).toFixed(1) : "0"}
                </span>
              </div>
            </div>
          </Card>

          {/* Stock Alert Settings */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Stock Alert
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Alert Threshold</p>
                <div className="px-3 py-2 rounded-lg border border-border bg-muted/50">
                  <p className="text-sm font-medium">10 units</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <p className={cn(
                  "text-sm font-medium",
                  product.stock < 10 ? "text-red-600" : "text-green-600"
                )}>
                  {product.stock < 10 ? "⚠️ Below threshold" : "✓ Stock healthy"}
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit Product
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Package className="w-4 h-4 mr-2" />
                Restock
              </Button>
              <Button className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-500/10" variant="outline">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Product
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Image Upload Dialog */}
      <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Product Image</DialogTitle>
            <DialogDescription>
              Choose to upload an image file or paste an image URL
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Method Selection */}
            <div className="flex gap-2">
              <Button
                type="button"
                variant={uploadMethod === "url" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setUploadMethod("url")}
              >
                <Link2 className="w-4 h-4 mr-2" />
                Image URL
              </Button>
              <Button
                type="button"
                variant={uploadMethod === "upload" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setUploadMethod("upload")}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload File
              </Button>
            </div>

            {/* URL Input */}
            {uploadMethod === "url" && (
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>
            )}

            {/* File Upload */}
            {uploadMethod === "upload" && (
              <div className="space-y-2">
                <Label htmlFor="imageFile">Upload Image</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <input
                    id="imageFile"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="imageFile"
                    className="cursor-pointer flex flex-col items-center gap-2"
                  >
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to select an image
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, WEBP up to 10MB
                    </p>
                  </label>
                </div>
              </div>
            )}

            {/* Preview */}
            {imageUrl && (
              <div className="space-y-2">
                <Label>Preview</Label>
                <div className="relative h-48 bg-muted rounded-lg overflow-hidden">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                      e.currentTarget.nextElementSibling?.classList.remove("hidden")
                    }}
                  />
                  <div className="hidden w-full h-full bg-gradient-to-br from-red-500/20 to-red-500/5 flex items-center justify-center">
                    <p className="text-sm text-red-600">Invalid image URL</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsImageDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveImage}
              disabled={!imageUrl}
            >
              Save Image
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
