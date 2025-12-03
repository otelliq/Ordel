"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  CheckCircle2,
  Circle,
  Copy,
  MessageCircle,
  Users,
  ArrowRight,
  Play,
} from "lucide-react"
import { onboardingSteps, providerBadges } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [copied, setCopied] = useState(false)
  const webhookUrl = "https://api.ordel.app/webhook/whatsapp/abc123"

  const handleCopy = () => {
    navigator.clipboard.writeText(webhookUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleComplete = () => {
    router.push("/mvp/dashboard")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Image
            src="/ordel-logo.svg"
            alt="Ordel"
            width={80}
            height={80}
            className="mx-auto [filter:brightness(0)_saturate(100%)_invert(76%)_sepia(52%)_saturate(552%)_hue-rotate(93deg)_brightness(96%)_contrast(92%)] dark:filter-none"
          />
          <h1 className="text-3xl font-bold text-foreground mt-4">Welcome to Ordel! 🎉</h1>
          <p className="text-muted-foreground mt-2">
            Let's get you set up in 3 quick steps
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {onboardingSteps.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                      idx <= currentStep
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {idx < currentStep ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span className="font-bold">{step.id}</span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "text-xs mt-2 text-center",
                      idx <= currentStep ? "text-primary font-medium" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </p>
                </div>
                {idx < onboardingSteps.length - 1 && (
                  <div
                    className={cn(
                      "h-1 flex-1 mx-2 rounded-full transition-all",
                      idx < currentStep ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8 shadow-xl">
            {/* Step 1: Connect WhatsApp */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center">
                    <MessageCircle className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Connect WhatsApp
                    </h2>
                    <p className="text-muted-foreground">
                      Choose your provider and configure the webhook
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">
                    Select Provider
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {providerBadges.map((provider) => (
                      <button
                        key={provider.name}
                        className={cn(
                          "p-4 rounded-lg border-2 transition-all hover:border-primary/50",
                          provider.status === "Connected"
                            ? "border-primary bg-primary/5"
                            : "border-border bg-muted/30"
                        )}
                      >
                        <p className="font-semibold text-foreground">{provider.name}</p>
                        <span
                          className={cn(
                            "inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium",
                            provider.accent
                          )}
                        >
                          {provider.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Your Webhook URL
                  </p>
                  <div className="flex gap-2">
                    <Input
                      value={webhookUrl}
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Copy this URL and paste it in your provider's webhook settings
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Test Message */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Play className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Send Test Message
                    </h2>
                    <p className="text-muted-foreground">
                      Verify the connection works with a real order
                    </p>
                  </div>
                </div>

                <Card className="p-6 bg-muted/50">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    📱 Send this message to your WhatsApp number:
                  </p>
                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-2xl rounded-tl-sm p-4">
                    <p className="text-sm text-foreground whitespace-pre-line font-mono">
                      {`Salam, ana Ahmed B.\nbghit:\n2 Adidas noir size 42\n1 Nike blanc 41\nLivraison l Casa, 123 Bd Mohammed V\n0612334455`}
                    </p>
                  </div>
                </Card>

                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                        Test message received!
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Order parsed successfully with 98% confidence
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Invite Team */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Invite Your Team
                    </h2>
                    <p className="text-muted-foreground">
                      Add teammates to help manage orders (optional)
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Input placeholder="teammate@example.com" />
                  <Button variant="outline" className="w-full">
                    + Add Another
                  </Button>
                </div>

                <Card className="p-4 bg-primary/5 border-primary/20">
                  <p className="text-sm text-primary font-medium">
                    💡 You can always invite team members later from Settings
                  </p>
                </Card>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              {currentStep > 0 ? (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < onboardingSteps.length - 1 ? (
                <Button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="rounded-full group"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  className="rounded-full shadow-lg shadow-primary/25 group"
                >
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Skip Option */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-6"
        >
          <button
            onClick={handleComplete}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skip for now →
          </button>
        </motion.div>
      </div>
    </div>
  )
}
