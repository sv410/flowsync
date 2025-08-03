"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Target, Calendar, BarChart3, Settings, Menu, Sparkles } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Toaster } from "sonner"
import GoalBreakdown from "@/components/goal-breakdown"
import TaskPlanner from "@/components/task-planner"
import TimeBlocking from "@/components/time-blocking"
import ProductivityCharts from "@/components/productivity-charts"
import MobileNavigation from "@/components/mobile-navigation"
import ProFeaturesModal from "@/components/pro-features-modal"
import { useGoals } from "@/hooks/use-goals"
import { useProFeatures } from "@/hooks/use-pro-features"

export default function Dashboard() {
  const { getActiveGoalsCount, getCompletedTasksCount, getTotalTasksCount } = useGoals()
  const { subscription, isSubscriptionActive, upgradeToPro } = useProFeatures()
  const [activeGoals, setActiveGoals] = useState(0)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [totalTasks, setTotalTasks] = useState(0)
  const [focusScore, setFocusScore] = useState(85)
  const [showProModal, setShowProModal] = useState(false)

  // Update stats when data changes
  useEffect(() => {
    const updateStats = () => {
      setActiveGoals(getActiveGoalsCount())
      setCompletedTasks(getCompletedTasksCount())
      setTotalTasks(getTotalTasksCount())

      // Calculate focus score based on completion rate
      const total = getTotalTasksCount()
      const completed = getCompletedTasksCount()
      if (total > 0) {
        setFocusScore(Math.round((completed / total) * 100))
      }
    }

    updateStats()

    // Update stats every 5 seconds to reflect changes
    const interval = setInterval(updateStats, 5000)
    return () => clearInterval(interval)
  }, [getActiveGoalsCount, getCompletedTasksCount, getTotalTasksCount])

  const handleUpgradeClick = () => {
    if (isSubscriptionActive()) {
      setShowProModal(true)
    } else {
      upgradeToPro()
      setShowProModal(true)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-2 sm:p-4 md:p-8">
        {/* Glassmorphic container with proper scrolling */}
        <div className="w-full max-w-7xl mx-auto backdrop-blur-xl bg-white/30 border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          {/* Header */}
          <header className="border-b-4 border-black p-4 sm:p-6 bg-white/40 backdrop-blur-md sticky top-0 z-50">
            <div className="flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl border-2 border-black flex items-center justify-center">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">FLOWSYNC</h1>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-2 border-black">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-bold">AI POWERED</span>
                </div>
              </div>

              {/* Mobile menu */}
              <div className="flex md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-xl border-2 border-black bg-transparent">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="border-r-4 border-black p-0 w-80">
                    <MobileNavigation />
                  </SheetContent>
                </Sheet>
              </div>

              {/* Desktop buttons */}
              <div className="hidden sm:flex items-center gap-3">
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <Plus className="h-4 w-4 mr-2" />
                  New Goal
                </Button>
                <Button
                  variant="outline"
                  className="rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-transparent"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </header>

          <div className="grid md:grid-cols-[280px_1fr] min-h-[calc(100vh-8rem)]">
            {/* Sidebar - Desktop only with proper scrolling */}
            <div className="hidden md:block border-r-4 border-black bg-white/40 overflow-y-auto">
              <div className="p-4 space-y-4">
                {/* Quick Stats */}
                <div className="space-y-4 mb-8">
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

                <nav className="space-y-2 mb-8">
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
                </nav>

                {/* Upgrade Card - Now clickable */}
                <Card
                  className="border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] cursor-pointer hover:scale-105 transition-transform"
                  onClick={handleUpgradeClick}
                >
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
              </div>
            </div>

            {/* Main content with proper scrolling */}
            <div className="overflow-y-auto">
              <div className="p-4 sm:p-6">
                <Tabs defaultValue="goals" className="w-full">
                  <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-6 sticky top-0 z-40">
                    <TabsTrigger
                      value="goals"
                      className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Goal Breakdown
                    </TabsTrigger>
                    <TabsTrigger
                      value="planner"
                      className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Task Planner
                    </TabsTrigger>
                    <TabsTrigger
                      value="timeblock"
                      className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
                    >
                      Time Blocking
                    </TabsTrigger>
                    <TabsTrigger
                      value="analytics"
                      className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </TabsTrigger>
                  </TabsList>

                  <div className="space-y-6">
                    <TabsContent value="goals" className="mt-0">
                      <GoalBreakdown />
                    </TabsContent>

                    <TabsContent value="planner" className="mt-0">
                      <TaskPlanner />
                    </TabsContent>

                    <TabsContent value="timeblock" className="mt-0">
                      <TimeBlocking />
                    </TabsContent>

                    <TabsContent value="analytics" className="mt-0">
                      <ProductivityCharts />
                    </TabsContent>
                  </div>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProFeaturesModal open={showProModal} onOpenChange={setShowProModal} />
      <Toaster position="top-right" />
    </>
  )
}
