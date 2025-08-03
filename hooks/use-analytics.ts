"use client"

import { useState, useEffect } from "react"
import { useGoals } from "./use-goals"
import { useTimeBlocks } from "./use-time-blocks"

export interface ProductivityData {
  date: string
  tasksCompleted: number
  tasksPlanned: number
  focusScore: number
  timeBlocked: number
  categories: Record<string, number>
}

export interface WeeklyStats {
  completionRate: number
  averageFocusScore: number
  totalTasks: number
  totalTimeBlocked: number
  bestDay: string
  improvementAreas: string[]
}

export function useAnalytics() {
  const { goals, getAllTasks } = useGoals()
  const { timeBlocks, getTimeStats } = useTimeBlocks()
  const [productivityData, setProductivityData] = useState<ProductivityData[]>([])
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats | null>(null)

  // Generate productivity data for the last 30 days
  useEffect(() => {
    generateProductivityData()
  }, [goals, timeBlocks])

  const generateProductivityData = () => {
    const data: ProductivityData[] = []
    const today = new Date()

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateString = date.toISOString().split("T")[0]

      const dayTasks = getAllTasks().filter((task) => task.dueDate === dateString)
      const completedTasks = dayTasks.filter((task) => task.completed)
      const timeStats = getTimeStats(dateString)

      // Calculate focus score based on completion rate and time blocking
      const completionRate = dayTasks.length > 0 ? completedTasks.length / dayTasks.length : 0
      const timeBlockingScore = Math.min(timeStats.totalTime / 8, 1) // Assume 8 hours is optimal
      const focusScore = Math.round((completionRate * 0.7 + timeBlockingScore * 0.3) * 100)

      data.push({
        date: dateString,
        tasksCompleted: completedTasks.length,
        tasksPlanned: dayTasks.length,
        focusScore: Math.max(focusScore, Math.random() * 30 + 60), // Add some randomness for demo
        timeBlocked: timeStats.totalTime,
        categories: timeStats.categories,
      })
    }

    setProductivityData(data)
    calculateWeeklyStats(data.slice(-7)) // Last 7 days
  }

  const calculateWeeklyStats = (weekData: ProductivityData[]) => {
    if (weekData.length === 0) return

    const totalCompleted = weekData.reduce((sum, day) => sum + day.tasksCompleted, 0)
    const totalPlanned = weekData.reduce((sum, day) => sum + day.tasksPlanned, 0)
    const averageFocus = weekData.reduce((sum, day) => sum + day.focusScore, 0) / weekData.length
    const totalTime = weekData.reduce((sum, day) => sum + day.timeBlocked, 0)

    // Find best performing day
    const bestDay = weekData.reduce((best, current) => (current.focusScore > best.focusScore ? current : best))

    // Generate improvement suggestions
    const improvementAreas = []
    if (averageFocus < 80) improvementAreas.push("Focus and concentration")
    if (totalCompleted / totalPlanned < 0.8) improvementAreas.push("Task completion rate")
    if (totalTime / 7 < 6) improvementAreas.push("Time blocking consistency")

    setWeeklyStats({
      completionRate: totalPlanned > 0 ? (totalCompleted / totalPlanned) * 100 : 0,
      averageFocusScore: averageFocus,
      totalTasks: totalCompleted,
      totalTimeBlocked: totalTime,
      bestDay: new Date(bestDay.date).toLocaleDateString("en-US", { weekday: "long" }),
      improvementAreas,
    })
  }

  const getMonthlyGoalProgress = () => {
    return goals.map((goal) => {
      const completedTasks = goal.tasks.filter((task) => task.completed).length
      const totalTasks = goal.tasks.length
      const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

      return {
        id: goal.id,
        title: goal.title,
        progress: Math.round(progress),
        category: goal.category,
        status: goal.status,
        dueDate: calculateGoalDueDate(goal.createdAt, goal.timeframe),
      }
    })
  }

  const calculateGoalDueDate = (createdAt: Date, timeframe: string): string => {
    const created = new Date(createdAt)
    const dueDate = new Date(created)

    switch (timeframe) {
      case "1-week":
        dueDate.setDate(created.getDate() + 7)
        break
      case "1-month":
        dueDate.setMonth(created.getMonth() + 1)
        break
      case "3-months":
        dueDate.setMonth(created.getMonth() + 3)
        break
      case "6-months":
        dueDate.setMonth(created.getMonth() + 6)
        break
      case "1-year":
        dueDate.setFullYear(created.getFullYear() + 1)
        break
    }

    return dueDate.toISOString().split("T")[0]
  }

  const getPeakPerformanceHours = () => {
    const hourlyStats: Record<number, { completed: number; total: number }> = {}

    timeBlocks.forEach((block) => {
      const startHour = Number.parseInt(block.startTime.split(":")[0])
      const endHour = Number.parseInt(block.endTime.split(":")[0])

      for (let hour = startHour; hour < endHour; hour++) {
        if (!hourlyStats[hour]) {
          hourlyStats[hour] = { completed: 0, total: 0 }
        }
        hourlyStats[hour].total++

        // Simulate completion based on category
        if (block.category === "Work" || block.category === "Learning") {
          hourlyStats[hour].completed += Math.random() > 0.3 ? 1 : 0
        }
      }
    })

    return Object.entries(hourlyStats)
      .map(([hour, stats]) => ({
        hour: Number.parseInt(hour),
        performance: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
        label: `${hour.padStart(2, "0")}:00 - ${(Number.parseInt(hour) + 1).toString().padStart(2, "0")}:00`,
      }))
      .sort((a, b) => b.performance - a.performance)
      .slice(0, 5)
  }

  const getBestPerformingDays = () => {
    const dayStats: Record<string, { focus: number; completion: number; count: number }> = {}

    productivityData.forEach((day) => {
      const dayName = new Date(day.date).toLocaleDateString("en-US", { weekday: "long" })

      if (!dayStats[dayName]) {
        dayStats[dayName] = { focus: 0, completion: 0, count: 0 }
      }

      dayStats[dayName].focus += day.focusScore
      dayStats[dayName].completion += day.tasksPlanned > 0 ? (day.tasksCompleted / day.tasksPlanned) * 100 : 0
      dayStats[dayName].count++
    })

    return Object.entries(dayStats)
      .map(([day, stats]) => ({
        day,
        averageFocus: Math.round(stats.focus / stats.count),
        averageCompletion: Math.round(stats.completion / stats.count),
        overallScore: Math.round((stats.focus + stats.completion) / (stats.count * 2)),
      }))
      .sort((a, b) => b.overallScore - a.overallScore)
  }

  const getAIInsights = () => {
    const insights = []
    const bestDays = getBestPerformingDays()
    const peakHours = getPeakPerformanceHours()

    if (bestDays.length > 0) {
      insights.push(`You're most productive on ${bestDays[0].day}s and ${bestDays[1]?.day || "weekdays"}`)
    }

    if (peakHours.length > 0) {
      insights.push(`Peak performance hours are ${peakHours[0].label}`)
    }

    if (weeklyStats) {
      if (weeklyStats.completionRate > 85) {
        insights.push("Excellent task completion rate - keep up the great work!")
      } else if (weeklyStats.completionRate < 70) {
        insights.push("Consider breaking down tasks into smaller, manageable chunks")
      }

      if (weeklyStats.averageFocusScore > 90) {
        insights.push("Outstanding focus levels - you're in the zone!")
      } else if (weeklyStats.averageFocusScore < 75) {
        insights.push("Try time-blocking techniques to improve focus")
      }
    }

    return insights
  }

  return {
    productivityData,
    weeklyStats,
    getMonthlyGoalProgress,
    getPeakPerformanceHours,
    getBestPerformingDays,
    getAIInsights,
    generateProductivityData,
  }
}
