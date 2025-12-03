"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Building, ArrowRight, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    phone: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate signup
    await new Promise((resolve) => setTimeout(resolve, 1500))
    router.push("/mvp/onboarding")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-block">
            <Image
              src="/ordel-logo.svg"
              alt="Ordel"
              width={80}
              height={80}
              className="mx-auto [filter:brightness(0)_saturate(100%)_invert(76%)_sepia(52%)_saturate(552%)_hue-rotate(93deg)_brightness(96%)_contrast(92%)] dark:filter-none"
            />
          </Link>
          <h1 className="text-2xl font-bold text-foreground mt-4">Get Started Free</h1>
          <p className="text-muted-foreground mt-2">
            Join Moroccan businesses automating orders
          </p>
        </motion.div>

        {/* Signup Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="businessName" className="text-foreground font-semibold mb-2 block">
                  Business Name *
                </Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="businessName"
                    type="text"
                    placeholder="e.g., Sneakers Casa"
                    value={formData.businessName}
                    onChange={(e) =>
                      setFormData({ ...formData, businessName: e.target.value })
                    }
                    required
                    className="pl-10 rounded-lg h-11"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground font-semibold mb-2 block">
                  Email Address *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="pl-10 rounded-lg h-11"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground font-semibold mb-2 block">
                  WhatsApp Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="06XXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="rounded-lg h-11 font-mono"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25 group"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Free Account
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By signing up, you agree to our{" "}
                <Link href="#" className="text-primary hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/mvp/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-6 text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-1">
            <span>✓</span> Free during beta
          </div>
          <div className="flex items-center gap-1">
            <span>✓</span> No credit card
          </div>
          <div className="flex items-center gap-1">
            <span>✓</span> 5 min setup
          </div>
        </motion.div>
      </div>
    </div>
  )
}
