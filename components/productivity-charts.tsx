"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, Target, Calendar, Award, Zap, CheckCircle2, RefreshCw } from "lucide-react"
import { useAnalytics } from "@/hooks/use-analytics"

export default function ProductivityCharts() {
  const {
    productivityData,
    weeklyStats,
    getMonthlyGoalProgress,
    getPeakPerformanceHours,
    getBestPerformingDays,
    getAIInsights,
    generateProductivityData,
  } = useAnalytics()

  const monthlyGoals = getMonthlyGoalProgress()
  const peakHours = getPeakPerformanceHours()
  const bestDays = getBestPerformingDays()
  const aiInsights = getAIInsights()
  const weeklyData = productivityData.slice(-7)

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500"
    if (progress >= 60) return "bg-yellow-500"
    if (progress >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Work":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "Learning":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "Health":
        return "bg-green-100 text-green-800 border-green-300"
      case "Personal":
        return "bg-pink-100 text-pink-800 border-pink-300"
      case "Finance":
        return "bg-emerald-100 text-emerald-800 border-emerald-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-green-600">
                {weeklyStats ? Math.round(weeklyStats.completionRate) : 0}%
              </div>
              <div className="text-sm font-bold text-gray-600">Completion Rate</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-blue-600">
                {weeklyStats ? Math.round(weeklyStats.averageFocusScore) : 0}
              </div>
              <div className="text-sm font-bold text-gray-600">Focus Score</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Target className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-purple-600">{monthlyGoals.length}</div>
              <div className="text-sm font-bold text-gray-600">Goals Active</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Award className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-orange-600">{weeklyStats ? weeklyStats.totalTasks : 0}</div>
              <div className="text-sm font-bold text-gray-600">Tasks This Week</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">ANALYTICS DASHBOARD</h2>
        <Button
          onClick={generateProductivityData}
          variant="outline"
          className="border-2 border-black rounded-xl font-bold bg-transparent"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Data
        </Button>
      </div>

      <Tabs defaultValue="weekly" className="w-full">
        <TabsList className="bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
          <TabsTrigger
            value="weekly"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Weekly
          </TabsTrigger>
          <TabsTrigger
            value="monthly"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Monthly
          </TabsTrigger>
          <TabsTrigger
            value="trends"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Trends
          </TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-6">
          {/* Weekly Task Completion Chart */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              WEEKLY TASK COMPLETION
            </h3>

            <div className="space-y-4">
              {weeklyData.map((day, index) => {
                const dayName = new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })
                const completionRate = day.tasksPlanned > 0 ? (day.tasksCompleted / day.tasksPlanned) * 100 : 0

                return (
                  <div key={day.date} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">{dayName}</span>
                      <span className="text-sm text-gray-600">
                        {day.tasksCompleted}/{day.tasksPlanned} tasks
                      </span>
                    </div>

                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-4 border-2 border-black">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${completionRate}%` }}
                        ></div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-black">{Math.round(completionRate)}%</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Focus Score Chart */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5" />
              FOCUS SCORE TREND
            </h3>

            <div className="space-y-4">
              {weeklyData.map((day, index) => {
                const dayName = new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })

                return (
                  <div key={day.date} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">{dayName}</span>
                      <span className="text-sm text-gray-600">{Math.round(day.focusScore)}% focus</span>
                    </div>

                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-4 border-2 border-black">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${day.focusScore}%` }}
                        ></div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">{Math.round(day.focusScore)}%</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-6">
          {/* Monthly Goals Progress */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <Target className="h-5 w-5" />
              MONTHLY GOALS PROGRESS
            </h3>

            <div className="space-y-4">
              {monthlyGoals.length === 0 ? (
                <div className="text-center py-8">
                  <Target className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">No active goals. Create some goals to track your progress!</p>
                </div>
              ) : (
                monthlyGoals.map((goal, index) => (
                  <Card key={goal.id} className="border-2 border-black rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold">{goal.title}</h4>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getCategoryColor(goal.category)} border-2 font-bold text-xs`}>
                          {goal.category}
                        </Badge>
                        <span className="text-sm text-gray-600">{goal.progress}%</span>
                      </div>
                    </div>

                    <div className="relative mb-2">
                      <div className="w-full bg-gray-200 rounded-full h-3 border-2 border-black">
                        <div
                          className={`${getProgressColor(goal.progress)} h-full rounded-full transition-all duration-500`}
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>Due: {new Date(goal.dueDate).toLocaleDateString()}</span>
                      <span>
                        {goal.progress >= 80 ? "🎯 On Track" : goal.progress >= 50 ? "⚠️ Needs Focus" : "🚨 Behind"}
                      </span>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </Card>

          {/* Monthly Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-lg font-black mb-4">MONTHLY SUMMARY</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-bold">Goals Completed:</span>
                  <span>
                    {monthlyGoals.filter((g) => g.progress >= 100).length}/{monthlyGoals.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Tasks Completed:</span>
                  <span>{weeklyStats?.totalTasks || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Average Focus:</span>
                  <span>{weeklyStats ? Math.round(weeklyStats.averageFocusScore) : 0}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Productivity Score:</span>
                  <span className="text-green-600 font-bold">
                    {weeklyStats && weeklyStats.completionRate >= 80
                      ? "A"
                      : weeklyStats && weeklyStats.completionRate >= 70
                        ? "B"
                        : weeklyStats && weeklyStats.completionRate >= 60
                          ? "C"
                          : "D"}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-lg font-black mb-4">ACHIEVEMENTS</h4>
              <div className="space-y-2">
                {weeklyStats && weeklyStats.completionRate >= 90 && (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Award className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-bold">High Achiever</span>
                  </div>
                )}
                {weeklyStats && weeklyStats.averageFocusScore >= 85 && (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                      <Zap className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-bold">Focus Master</span>
                  </div>
                )}
                {monthlyGoals.filter((g) => g.progress >= 100).length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                      <Target className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-bold">Goal Crusher</span>
                  </div>
                )}
                {(!weeklyStats ||
                  (weeklyStats.completionRate < 90 &&
                    weeklyStats.averageFocusScore < 85 &&
                    monthlyGoals.filter((g) => g.progress >= 100).length === 0)) && (
                  <div className="text-center py-4">
                    <p className="text-gray-600 text-sm">Keep working to unlock achievements!</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              PRODUCTIVITY TRENDS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-3">Best Performing Days</h4>
                <div className="space-y-2">
                  {bestDays.slice(0, 3).map((day, index) => (
                    <div
                      key={day.day}
                      className="flex justify-between items-center p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200"
                    >
                      <span className="font-bold">{day.day}</span>
                      <span className="text-green-600">{day.overallScore}% avg</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-3">Peak Performance Hours</h4>
                <div className="space-y-2">
                  {peakHours.slice(0, 3).map((hour, index) => (
                    <div
                      key={hour.hour}
                      className="flex justify-between items-center p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200"
                    >
                      <span className="font-bold">{hour.label}</span>
                      <span className="text-yellow-600">{Math.round(hour.performance)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-black">
              <h4 className="font-bold mb-2">💡 AI Insights</h4>
              <ul className="text-sm space-y-1">
                {aiInsights.length > 0 ? (
                  aiInsights.map((insight, index) => <li key={index}>• {insight}</li>)
                ) : (
                  <li>• Keep using TaskTuner to generate personalized insights!</li>
                )}
              </ul>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
