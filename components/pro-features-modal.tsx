"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Sparkles, FolderSyncIcon as Sync, Calendar, BarChart3, Brain, Check, Crown, Settings, X } from "lucide-react"
import { useProFeatures } from "@/hooks/use-pro-features"
import { toast } from "sonner"

interface ProFeaturesModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ProFeaturesModal({ open, onOpenChange }: ProFeaturesModalProps) {
  const {
    subscription,
    proFeatures,
    upgradeToPro,
    downgradeToFree,
    isFeatureEnabled,
    isSubscriptionActive,
    getDaysUntilExpiry,
  } = useProFeatures()

  const [activeTab, setActiveTab] = useState("features")

  const handleUpgrade = () => {
    upgradeToPro()
    toast.success("Welcome to FlowSync Pro! 🎉")
  }

  const handleDowngrade = () => {
    downgradeToFree()
    toast.success("Downgraded to free plan")
  }

  const categoryIcons = {
    sync: Sync,
    integration: Calendar,
    analytics: BarChart3,
    ai: Brain,
  }

  const categoryColors = {
    sync: "bg-blue-100 text-blue-800 border-blue-300",
    integration: "bg-green-100 text-green-800 border-green-300",
    analytics: "bg-purple-100 text-purple-800 border-purple-300",
    ai: "bg-orange-100 text-orange-800 border-orange-300",
  }

  const pricingPlans = [
    {
      name: "Free",
      price: "Rs. 0",
      period: "forever",
      features: [
        "Up to 3 active goals",
        "Basic task management",
        "Simple time blocking",
        "Basic analytics",
        "Local data storage",
      ],
      current: subscription.plan === "free",
    },
    {
      name: "Pro",
      price: "Rs. 799",
      period: "per month",
      features: [
        "Unlimited goals and tasks",
        "Multi-device sync",
        "Calendar integrations",
        "Advanced analytics",
        "AI recommendations",
        "Team collaboration",
        "Priority support",
        "Custom templates",
      ],
      current: subscription.plan === "pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Rs. 2,399",
      period: "per month",
      features: [
        "Everything in Pro",
        "Advanced team features",
        "Custom integrations",
        "Dedicated support",
        "SSO authentication",
        "Advanced security",
        "Custom branding",
        "API access",
      ],
      current: subscription.plan === "enterprise",
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-4 border-black rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black flex items-center gap-2">
            <Crown className="h-6 w-6 text-yellow-500" />
            FLOWSYNC PRO FEATURES
            {isSubscriptionActive() && (
              <Badge className="bg-green-100 text-green-800 border-2 border-green-300 font-bold">Active</Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white/50 border-2 border-black rounded-xl p-1">
            <TabsTrigger
              value="features"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Features
            </TabsTrigger>
            <TabsTrigger
              value="pricing"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Crown className="h-4 w-4 mr-2" />
              Pricing
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="space-y-6 mt-6">
            {/* Subscription Status */}
            {isSubscriptionActive() && (
              <Card className="border-4 border-black rounded-xl p-6 bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black text-green-800">Pro Subscription Active</h3>
                    <p className="text-green-600">
                      {getDaysUntilExpiry()} days remaining • Expires {subscription.expiresAt?.toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className="bg-green-500 text-white border-2 border-green-600 font-bold px-4 py-2">
                    <Crown className="h-4 w-4 mr-1" />
                    PRO
                  </Badge>
                </div>
              </Card>
            )}

            {/* Feature Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(
                proFeatures.reduce(
                  (acc, feature) => {
                    if (!acc[feature.category]) acc[feature.category] = []
                    acc[feature.category].push(feature)
                    return acc
                  },
                  {} as Record<string, typeof proFeatures>,
                ),
              ).map(([category, features]) => {
                const IconComponent = categoryIcons[category as keyof typeof categoryIcons]
                const colorClass = categoryColors[category as keyof typeof categoryColors]

                return (
                  <Card
                    key={category}
                    className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <IconComponent className="h-5 w-5" />
                      <h3 className="text-lg font-black capitalize">{category}</h3>
                      <Badge className={`${colorClass} border-2 font-bold text-xs`}>{features.length} features</Badge>
                    </div>

                    <div className="space-y-3">
                      {features.map((feature) => (
                        <div
                          key={feature.id}
                          className="flex items-start gap-3 p-3 rounded-lg bg-white/50 border-2 border-gray-200"
                        >
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                              isFeatureEnabled(feature.id) ? "bg-green-500" : "bg-gray-300"
                            }`}
                          >
                            {isFeatureEnabled(feature.id) ? (
                              <Check className="h-3 w-3 text-white" />
                            ) : (
                              <X className="h-3 w-3 text-gray-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-sm">{feature.name}</h4>
                            <p className="text-xs text-gray-600">{feature.description}</p>
                          </div>
                          {feature.premium && !isFeatureEnabled(feature.id) && (
                            <Badge className="bg-yellow-100 text-yellow-800 border-2 border-yellow-300 font-bold text-xs">
                              PRO
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* CTA */}
            {!isSubscriptionActive() && (
              <Card className="border-4 border-black rounded-xl p-6 bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="text-center">
                  <h3 className="text-xl font-black mb-2">Unlock All Pro Features</h3>
                  <p className="text-gray-600 mb-4">
                    Get unlimited access to all premium features and boost your productivity
                  </p>
                  <Button
                    onClick={handleUpgrade}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] px-8 py-3"
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Pro - Rs. 799/month
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`border-4 border-black rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                    plan.popular ? "ring-4 ring-yellow-400" : ""
                  } ${plan.current ? "bg-green-50" : "bg-white"}`}
                >
                  {plan.popular && (
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-center py-2 font-bold text-sm">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="p-6">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-black">{plan.name}</h3>
                      <div className="flex items-baseline justify-center gap-1 mt-2">
                        <span className="text-3xl font-black">{plan.price}</span>
                        <span className="text-gray-600">/{plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                        plan.current
                          ? "bg-green-500 text-white"
                          : plan.name === "Pro"
                            ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                            : "bg-transparent"
                      }`}
                      variant={plan.current ? "default" : "outline"}
                      disabled={plan.current}
                      onClick={() => {
                        if (plan.name === "Pro" && !plan.current) {
                          handleUpgrade()
                        }
                      }}
                    >
                      {plan.current ? "Current Plan" : `Choose ${plan.name}`}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="border-4 border-black rounded-xl p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="text-center">
                <h3 className="text-lg font-black mb-2">30-Day Money Back Guarantee</h3>
                <p className="text-gray-600">
                  Try FlowSync Pro risk-free. If you're not completely satisfied, get a full refund within 30 days.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6 mt-6">
            {isSubscriptionActive() ? (
              <>
                {/* Subscription Management */}
                <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="text-lg font-black mb-4">Subscription Management</h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-200">
                      <div>
                        <h4 className="font-bold text-green-800">Pro Plan Active</h4>
                        <p className="text-sm text-green-600">
                          Renews on {subscription.expiresAt?.toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className="bg-green-500 text-white border-2 border-green-600 font-bold">ACTIVE</Badge>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="rounded-xl border-2 border-black font-bold bg-transparent">
                        Update Payment
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl border-2 border-black font-bold bg-transparent text-red-600 hover:bg-red-50"
                        onClick={handleDowngrade}
                      >
                        Cancel Subscription
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Feature Toggles */}
                <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="text-lg font-black mb-4">Feature Settings</h3>

                  <div className="space-y-4">
                    {proFeatures.map((feature) => (
                      <div
                        key={feature.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-white/50 border-2 border-gray-200"
                      >
                        <div className="flex-1">
                          <Label htmlFor={feature.id} className="font-bold cursor-pointer">
                            {feature.name}
                          </Label>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                        <Switch id={feature.id} checked={isFeatureEnabled(feature.id)} disabled={!feature.premium} />
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            ) : (
              <Card className="border-4 border-black rounded-xl p-8 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Crown className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-2">Upgrade to Access Settings</h3>
                <p className="text-gray-600 mb-4">
                  Pro subscribers can manage their features and subscription settings here.
                </p>
                <Button
                  onClick={handleUpgrade}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade to Pro
                </Button>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
