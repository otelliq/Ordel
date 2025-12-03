"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Search,
  Filter,
  Plus,
  Package,
  TrendingUp,
  AlertCircle,
  Edit,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Trophy,
  Upload,
  Link2,
} from "lucide-react"
import { mockProducts, mockOrders, type Product } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { useToast } from "@/components/mvp/toast"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [brandFilter, setBrandFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [uploadMethod, setUploadMethod] = useState<"url" | "upload">("url")
  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
    sizes: "",
    image: "",
  })

  const { addToast } = useToast()

  // Calculate best seller
  const productSales = products.map((product) => {
    const totalSold = mockOrders.reduce((total, order) => {
      const productItem = order.items.find((item) => item.product === product.name)
      return total + (productItem?.qty || 0)
    }, 0)
    return { ...product, totalSold }
  })

  const bestSeller = productSales.reduce((best, current) => 
    current.totalSold > best.totalSold ? current : best
  , productSales[0])

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesBrand = brandFilter === "all" || product.brand === brandFilter
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesBrand && matchesCategory
  })

  const uniqueBrands = Array.from(new Set(products.map((p) => p.brand)))
  const uniqueCategories = Array.from(new Set(products.map((p) => p.category)))

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.brand || !newProduct.category || !newProduct.price || !newProduct.stock) {
      addToast({ type: "error", message: "Please fill in all required fields" })
      return
    }

    const product: Product = {
      id: `PRD-${String(products.length + 1).padStart(3, '0')}`,
      name: newProduct.name,
      brand: newProduct.brand,
      category: newProduct.category,
      price: parseInt(newProduct.price),
      stock: parseInt(newProduct.stock),
      sizes: newProduct.sizes.split(',').map(s => s.trim()).filter(s => s),
      image: newProduct.image || undefined,
      createdAt: new Date().toISOString(),
    }

    setProducts([...products, product])
    setNewProduct({ name: "", brand: "", category: "", price: "", stock: "", sizes: "", image: "" })
    setIsAddDialogOpen(false)
    addToast({ type: "success", message: `Product ${product.name} added successfully!` })
  }

  const stats = [
    {
      label: "Total Products",
      value: products.length.toString(),
      change: "+5 this month",
      trend: "up" as const,
    },
    {
      label: "Total Stock",
      value: products.reduce((sum, p) => sum + p.stock, 0).toString(),
      change: "items available",
      trend: "up" as const,
    },
    {
      label: "Low Stock",
      value: products.filter((p) => p.stock < 10).length.toString(),
      change: "needs reorder",
      trend: "down" as const,
    },
    {
      label: "Avg Price",
      value: `${Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length)} MAD`,
      change: "+8% this month",
      trend: "up" as const,
    },
  ]

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground mt-1">
            Manage your product catalog and inventory
          </p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          className="rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all group"
        >
          <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
          Add Product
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

      {/* Filters and Search */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products, brands, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
            >
              <option value="all">All Brands</option>
              {uniqueBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
            >
              <option value="all">All Categories</option>
              {uniqueCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product, idx) => (
          <Link key={product.id} href={`/mvp/products/${product.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 group">
                {/* Product Image */}
                <div className="h-48 bg-muted relative overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <Package className="w-16 h-16 text-primary/40" />
                    </div>
                  )}
                  {product.id === bestSeller.id && (
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold flex items-center gap-1 shadow-lg animate-pulse">
                      <Trophy className="w-3 h-3" />
                      Best Seller
                    </div>
                  )}
                  {product.stock < 10 && (
                    <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-red-500/90 text-white text-xs font-medium flex items-center gap-1 shadow-lg">
                      <AlertCircle className="w-3 h-3" />
                      Low Stock
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-black/70 text-white text-xs font-medium backdrop-blur-sm">
                    {product.stock} left
                  </div>
                </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs text-muted-foreground mb-1">
                      {product.id}
                    </p>
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{product.brand}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    {product.category}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      product.stock > 15
                        ? "bg-green-500/20 text-green-600"
                        : product.stock > 5
                        ? "bg-yellow-500/20 text-yellow-600"
                        : "bg-red-500/20 text-red-600"
                    )}
                  >
                    {product.stock} in stock
                  </span>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Available sizes:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-2 py-0.5 rounded bg-muted text-xs font-medium"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <p className="text-lg font-bold text-primary">{product.price} MAD</p>
                  </div>
                  <div className="flex gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-500/10"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
            </motion.div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <Card className="p-12">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Package className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground mb-2">No products found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </Card>
        </motion.div>
      )}

      {/* Add Product Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>
              Enter the details for the new product. All fields are required except image URL.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                placeholder="e.g. Air Max 90"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="brand">Brand *</Label>
                <Input
                  id="brand"
                  placeholder="e.g. Nike"
                  value={newProduct.brand}
                  onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="category">Category *</Label>
                <Input
                  id="category"
                  placeholder="e.g. Sneakers"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Price (MAD) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="750"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="stock">Stock *</Label>
                <Input
                  id="stock"
                  type="number"
                  placeholder="20"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="sizes">Available Sizes (comma separated) *</Label>
              <Input
                id="sizes"
                placeholder="39, 40, 41, 42, 43"
                value={newProduct.sizes}
                onChange={(e) => setNewProduct({ ...newProduct, sizes: e.target.value })}
              />
            </div>
            
            {/* Image Upload Section */}
            <div className="grid gap-3">
              <Label>Product Image (optional)</Label>
              
              {/* Method Selection */}
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={uploadMethod === "url" ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                  onClick={() => setUploadMethod("url")}
                >
                  <Link2 className="w-3 h-3 mr-2" />
                  URL
                </Button>
                <Button
                  type="button"
                  variant={uploadMethod === "upload" ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                  onClick={() => setUploadMethod("upload")}
                >
                  <Upload className="w-3 h-3 mr-2" />
                  Upload
                </Button>
              </div>

              {/* URL Input */}
              {uploadMethod === "url" && (
                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                />
              )}

              {/* File Upload */}
              {uploadMethod === "upload" && (
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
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
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to select an image
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, WEBP up to 10MB
                    </p>
                  </label>
                </div>
              )}

              {/* Preview */}
              {newProduct.image && (
                <div className="relative h-32 bg-muted rounded-lg overflow-hidden">
                  <img
                    src={newProduct.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                      e.currentTarget.nextElementSibling?.classList.remove("hidden")
                    }}
                  />
                  <div className="hidden w-full h-full bg-gradient-to-br from-red-500/20 to-red-500/5 flex items-center justify-center">
                    <p className="text-sm text-red-600">Invalid image</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddProduct}>
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
