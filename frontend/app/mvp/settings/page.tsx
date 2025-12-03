"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Settings as SettingsIcon,
  MessageCircle,
  Key,
  Users,
  Bell,
  Globe,
  Palette,
  Save,
  Copy,
  CheckCircle2,
  Plus,
  Trash2,
} from "lucide-react"
import { providerBadges } from "@/components/mvp/mock-data"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/mvp/toast"

export default function SettingsPage() {
  const { addToast } = useToast()
  const [webhookUrl] = useState("https://api.ordel.app/webhook/whatsapp/abc123")
  const [apiKey] = useState("ordel_sk_live_abc123xyz456def789")
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    addToast({
      type: 'success',
      message: `${type === 'webhook' ? 'Webhook URL' : 'API Key'} copied to clipboard!`,
      duration: 2000
    })
    setTimeout(() => setCopied(null), 2000)
  }

  const teamMembers = [
    { name: "Ahmed B.", email: "ahmed@example.com", role: "Owner", avatar: "AB" },
    { name: "Sara L.", email: "sara@example.com", role: "Admin", avatar: "SL" },
    { name: "Fatima Z.", email: "fatima@example.com", role: "Member", avatar: "FZ" },
  ]

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account, integrations, and team
        </p>
      </div>

      {/* WhatsApp Integration */}
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">WhatsApp Integration</h2>
            <p className="text-sm text-muted-foreground">
              Connect your WhatsApp Business account
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Provider Status */}
          <div>
            <Label className="text-sm font-semibold text-foreground mb-3 block">
              Connected Providers
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {providerBadges.map((provider) => (
                <div
                  key={provider.name}
                  className={cn(
                    "p-4 rounded-lg border-2 transition-all",
                    provider.status === "Connected"
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-muted/30"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-foreground">{provider.name}</p>
                    {provider.status === "Connected" && (
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "inline-block px-2 py-1 rounded-full text-xs font-medium",
                      provider.accent
                    )}
                  >
                    {provider.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Webhook URL */}
          <div>
            <Label htmlFor="webhook" className="text-sm font-semibold text-foreground mb-2 block">
              Webhook URL
            </Label>
            <div className="flex gap-2">
              <Input
                id="webhook"
                value={webhookUrl}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy(webhookUrl, "webhook")}
                className="hover:scale-110 transition-transform"
              >
                {copied === "webhook" ? (
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Copy this URL and paste it in your WhatsApp provider settings
            </p>
          </div>

          {/* API Key */}
          <div>
            <Label htmlFor="apiKey" className="text-sm font-semibold text-foreground mb-2 block">
              API Key
            </Label>
            <div className="flex gap-2">
              <Input
                id="apiKey"
                value={apiKey}
                readOnly
                type="password"
                className="font-mono text-sm"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy(apiKey, "apiKey")}
              >
                {copied === "apiKey" ? (
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Keep this secret! Use it to authenticate API requests
            </p>
          </div>
        </div>
      </Card>

      {/* Team Management */}
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Team Members</h2>
              <p className="text-sm text-muted-foreground">
                Manage who has access to your dashboard
              </p>
            </div>
          </div>
          <Button size="sm" className="rounded-full">
            <Plus className="w-4 h-4 mr-2" />
            Invite
          </Button>
        </div>

        <div className="space-y-3">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.email}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  {member.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {member.role}
                </span>
                {member.role !== "Owner" && (
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Business Settings */}
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
            <SettingsIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Business Settings</h2>
            <p className="text-sm text-muted-foreground">
              Configure your business information
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="businessName" className="text-sm font-semibold text-foreground mb-2 block">
                Business Name
              </Label>
              <Input
                id="businessName"
                defaultValue="Sneakers Casa"
                className="rounded-lg"
              />
            </div>

            <div>
              <Label htmlFor="businessPhone" className="text-sm font-semibold text-foreground mb-2 block">
                Business Phone
              </Label>
              <Input
                id="businessPhone"
                defaultValue="0612-334455"
                className="rounded-lg font-mono"
              />
            </div>

            <div>
              <Label htmlFor="city" className="text-sm font-semibold text-foreground mb-2 block">
                City
              </Label>
              <Input
                id="city"
                defaultValue="Casablanca"
                className="rounded-lg"
              />
            </div>

            <div>
              <Label htmlFor="timezone" className="text-sm font-semibold text-foreground mb-2 block">
                Timezone
              </Label>
              <select
                id="timezone"
                className="w-full h-10 px-3 rounded-lg border border-border bg-background text-foreground text-sm"
              >
                <option value="Africa/Casablanca">Africa/Casablanca (GMT+1)</option>
                <option value="Europe/Paris">Europe/Paris (GMT+2)</option>
              </select>
            </div>
          </div>

          <Button 
            className="rounded-full"
            onClick={() => {
              addToast({
                type: 'success',
                message: 'Business settings saved successfully!',
                duration: 2500
              })
            }}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
            <Bell className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Notifications</h2>
            <p className="text-sm text-muted-foreground">
              Choose when and how you want to be notified
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: "New orders", description: "Get notified when a new order arrives" },
            { label: "Order updates", description: "Status changes and customer messages" },
            { label: "Daily reports", description: "Receive a daily summary of your orders" },
            { label: "Marketing updates", description: "New features and product updates" },
          ].map((item) => (
            <label
              key={item.label}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/30 transition-colors cursor-pointer"
            >
              <div>
                <p className="font-semibold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer"
              />
            </label>
          ))}
        </div>
      </Card>
    </div>
  )
}
