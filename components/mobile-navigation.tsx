"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Target, Calendar, BarChart3, Settings, Plus, Sparkles, User, Bell, HelpCircle, LogOut } from "lucide-react"
import { useGoals } from "@/hooks/use-goals"
import { useProFeatures } from "@/hooks/use-pro-features"

export default function MobileNavigation() {
  const { getActiveGoalsCount, getCompletedTasksCount, getTotalTasksCount } = useGoals()
  const { subscription, isSubscriptionActive } = useProFeatures()

  const activeGoals = getActiveGoalsCount()
  const completedTasks = getCompletedTasksCount()
  const totalTasks = getTotalTasksCount()
  const focusScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="p-4 h-full bg-white/40 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 p-4">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl border-2 border-black flex items-center justify-center">
          <Target className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-black">TASKTUNER</h2>
          <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-2 border-black">
            <Sparkles className="h-3 w-3" />
            <span className="text-xs font-bold">AI POWERED</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="space-y-3 mb-6">
        <Card className="border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-center">
            <div className="text-2xl font-black text-purple-600">{activeGoals}</div>
            <div className="text-sm font-bold">Active Goals</div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-center">
            <div className="text-2xl font-black text-green-600">{completedTasks}</div>
            <div className="text-sm font-bold">Tasks Done</div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="text-center">
            <div className="text-2xl font-black text-blue-600">{focusScore}%</div>
            <div className="text-sm font-bold">Focus Score</div>
          </div>
        </Card>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-6">
        <Button className="w-full justify-start gap-2 bg-black text-white rounded-xl font-bold">
          <Target className="h-5 w-5" /> Goals
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent"
        >
          <Calendar className="h-5 w-5" /> Time Blocks
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent"
        >
          <BarChart3 className="h-5 w-5" /> Analytics
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent"
        >
          <Settings className="h-5 w-5" /> Settings
        </Button>
      </nav>

      <Separator className="my-4" />

      {/* Quick Actions */}
      <div className="space-y-2 mb-6">
        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <Plus className="h-4 w-4 mr-2" />
          New Goal
        </Button>
        <Button variant="outline" className="w-full rounded-xl border-2 border-black font-bold bg-transparent">
          <Bell className="h-4 w-4 mr-2" />
          Notifications
        </Button>
      </div>

      {/* Subscription Status */}
      <Card className="border-4 border-black rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6">
        <div
          className={`p-4 text-black ${isSubscriptionActive() ? "bg-gradient-to-br from-green-400 to-emerald-500" : "bg-gradient-to-br from-yellow-400 to-orange-500"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5" />
            <span className="font-bold">{isSubscriptionActive() ? "Pro Active" : "Pro Features"}</span>
          </div>
          <p className="text-sm mb-3">
            {isSubscriptionActive()
              ? "All premium features unlocked!"
              : "Multi-device sync, calendar integrations & advanced analytics"}
          </p>
          <Button className="w-full bg-black text-white rounded-xl border-2 border-black font-bold text-sm">
            {isSubscriptionActive() ? "Manage Plan" : "Upgrade Now"}
          </Button>
        </div>
      </Card>

      {/* User Menu */}
      <div className="space-y-2">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent"
        >
          <User className="h-4 w-4" /> Profile
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent"
        >
          <HelpCircle className="h-4 w-4" /> Help & Support
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 rounded-xl border-2 border-black font-bold bg-transparent text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </Button>
      </div>
    </div>
  )
}
