"use client"

import { useState, useEffect } from "react"

interface ProFeature {
  id: string
  name: string
  description: string
  category: "sync" | "integration" | "analytics" | "ai"
  premium: boolean
  enabled: boolean
}

interface Subscription {
  plan: "free" | "pro" | "enterprise"
  active: boolean
  expiresAt: Date | null
  features: string[]
}

const defaultProFeatures: ProFeature[] = [
  {
    id: "multi-device-sync",
    name: "Multi-Device Sync",
    description: "Sync your data across all devices in real-time",
    category: "sync",
    premium: true,
    enabled: false,
  },
  {
    id: "cloud-backup",
    name: "Cloud Backup",
    description: "Automatic backup of all your data to the cloud",
    category: "sync",
    premium: true,
    enabled: false,
  },
  {
    id: "google-calendar",
    name: "Google Calendar Integration",
    description: "Sync with your Google Calendar events",
    category: "integration",
    premium: true,
    enabled: false,
  },
  {
    id: "outlook-integration",
    name: "Outlook Integration",
    description: "Connect with Microsoft Outlook calendar",
    category: "integration",
    premium: true,
    enabled: false,
  },
  {
    id: "slack-notifications",
    name: "Slack Notifications",
    description: "Get task reminders in your Slack workspace",
    category: "integration",
    premium: true,
    enabled: false,
  },
  {
    id: "advanced-analytics",
    name: "Advanced Analytics",
    description: "Detailed productivity insights and trends",
    category: "analytics",
    premium: true,
    enabled: false,
  },
  {
    id: "custom-reports",
    name: "Custom Reports",
    description: "Create personalized productivity reports",
    category: "analytics",
    premium: true,
    enabled: false,
  },
  {
    id: "team-analytics",
    name: "Team Analytics",
    description: "Track team productivity and collaboration",
    category: "analytics",
    premium: true,
    enabled: false,
  },
  {
    id: "ai-recommendations",
    name: "AI Recommendations",
    description: "Get personalized productivity suggestions",
    category: "ai",
    premium: true,
    enabled: false,
  },
  {
    id: "smart-scheduling",
    name: "Smart Scheduling",
    description: "AI-powered optimal time slot suggestions",
    category: "ai",
    premium: true,
    enabled: false,
  },
  {
    id: "goal-optimization",
    name: "Goal Optimization",
    description: "AI analysis to optimize your goal achievement",
    category: "ai",
    premium: true,
    enabled: false,
  },
]

const defaultSubscription: Subscription = {
  plan: "free",
  active: false,
  expiresAt: null,
  features: [],
}

export function useProFeatures() {
  const [proFeatures, setProFeatures] = useState<ProFeature[]>(defaultProFeatures)
  const [subscription, setSubscription] = useState<Subscription>(defaultSubscription)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedFeatures = localStorage.getItem("flowsync-pro-features")
    const savedSubscription = localStorage.getItem("flowsync-subscription")

    if (savedFeatures) {
      try {
        setProFeatures(JSON.parse(savedFeatures))
      } catch (error) {
        console.error("Error loading pro features:", error)
      }
    }

    if (savedSubscription) {
      try {
        const parsed = JSON.parse(savedSubscription)
        setSubscription({
          ...parsed,
          expiresAt: parsed.expiresAt ? new Date(parsed.expiresAt) : null,
        })
      } catch (error) {
        console.error("Error loading subscription:", error)
      }
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("flowsync-pro-features", JSON.stringify(proFeatures))
  }, [proFeatures])

  useEffect(() => {
    localStorage.setItem("flowsync-subscription", JSON.stringify(subscription))
  }, [subscription])

  const upgradeToPro = () => {
    const expiresAt = new Date()
    expiresAt.setMonth(expiresAt.getMonth() + 1) // 1 month from now

    setSubscription({
      plan: "pro",
      active: true,
      expiresAt,
      features: proFeatures.filter((f) => f.premium).map((f) => f.id),
    })

    // Enable all premium features
    setProFeatures((prev) =>
      prev.map((feature) => ({
        ...feature,
        enabled: feature.premium ? true : feature.enabled,
      })),
    )
  }

  const downgradeToFree = () => {
    setSubscription({
      plan: "free",
      active: false,
      expiresAt: null,
      features: [],
    })

    // Disable all premium features
    setProFeatures((prev) =>
      prev.map((feature) => ({
        ...feature,
        enabled: feature.premium ? false : feature.enabled,
      })),
    )
  }

  const isSubscriptionActive = () => {
    if (!subscription.active) return false
    if (!subscription.expiresAt) return false
    return new Date() < subscription.expiresAt
  }

  const isFeatureEnabled = (featureId: string) => {
    const feature = proFeatures.find((f) => f.id === featureId)
    if (!feature) return false

    if (feature.premium && !isSubscriptionActive()) return false
    return feature.enabled
  }

  const toggleFeature = (featureId: string) => {
    setProFeatures((prev) =>
      prev.map((feature) => (feature.id === featureId ? { ...feature, enabled: !feature.enabled } : feature)),
    )
  }

  const getDaysUntilExpiry = () => {
    if (!subscription.expiresAt) return 0
    const now = new Date()
    const expiry = subscription.expiresAt
    const diffTime = expiry.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  return {
    proFeatures,
    subscription,
    upgradeToPro,
    downgradeToFree,
    isSubscriptionActive,
    isFeatureEnabled,
    toggleFeature,
    getDaysUntilExpiry,
  }
}
