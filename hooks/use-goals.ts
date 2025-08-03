"use client"

import { useState, useEffect } from "react"

export interface Task {
  id: string
  title: string
  description: string
  priority: number
  urgency: number
  importance: number
  category: string
  dueDate: string
  estimatedTime: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Goal {
  id: string
  title: string
  description: string
  priority: number
  timeframe: string
  category: string
  status: "active" | "completed" | "paused"
  tasks: Task[]
  createdAt: Date
  updatedAt: Date
}

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(false)

  // Load goals from localStorage on mount
  useEffect(() => {
    const savedGoals = localStorage.getItem("tasktuner-goals")
    if (savedGoals) {
      try {
        const parsed = JSON.parse(savedGoals)
        setGoals(
          parsed.map((goal: any) => ({
            ...goal,
            createdAt: new Date(goal.createdAt),
            updatedAt: new Date(goal.updatedAt),
            tasks: goal.tasks.map((task: any) => ({
              ...task,
              createdAt: new Date(task.createdAt),
              updatedAt: new Date(task.updatedAt),
            })),
          })),
        )
      } catch (error) {
        console.error("Error loading goals:", error)
      }
    }
  }, [])

  // Save goals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasktuner-goals", JSON.stringify(goals))
  }, [goals])

  const generateAITasks = (goalTitle: string, category: string, timeframe: string): Task[] => {
    const taskTemplates = {
      Work: [
        "Research market trends and competitors",
        "Create detailed project timeline",
        "Set up development environment",
        "Design user interface mockups",
        "Implement core functionality",
        "Test and debug features",
        "Prepare documentation",
        "Deploy to production",
      ],
      Personal: [
        "Define specific objectives",
        "Create action plan",
        "Set up tracking system",
        "Establish daily routine",
        "Monitor progress weekly",
        "Adjust strategy as needed",
        "Celebrate milestones",
        "Review and reflect",
      ],
      Health: [
        "Consult with healthcare professional",
        "Create workout schedule",
        "Plan healthy meal prep",
        "Track daily progress",
        "Set weekly goals",
        "Monitor key metrics",
        "Adjust routine based on results",
        "Maintain consistency",
      ],
      Learning: [
        "Research learning resources",
        "Create study schedule",
        "Set up learning environment",
        "Complete foundational modules",
        "Practice regularly",
        "Take assessments",
        "Apply knowledge practically",
        "Review and reinforce",
      ],
      Finance: [
        "Analyze current financial situation",
        "Set specific financial targets",
        "Create budget plan",
        "Research investment options",
        "Set up tracking systems",
        "Monitor progress monthly",
        "Adjust strategy as needed",
        "Review and optimize",
      ],
    }

    const templates = taskTemplates[category as keyof typeof taskTemplates] || taskTemplates.Personal
    const numTasks = Math.min(templates.length, timeframe === "1-week" ? 4 : timeframe === "1-month" ? 6 : 8)

    return templates.slice(0, numTasks).map((template, index) => ({
      id: `task-${Date.now()}-${index}`,
      title: template,
      description: `${template} for ${goalTitle}`,
      priority: Math.random() * 40 + 60, // 60-100 priority
      urgency: Math.random() * 50 + 50,
      importance: Math.random() * 50 + 50,
      category,
      dueDate: calculateTaskDueDate(timeframe, index, numTasks),
      estimatedTime: ["30 minutes", "1 hour", "2 hours", "3+ hours"][Math.floor(Math.random() * 4)],
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }))
  }

  const calculateTaskDueDate = (timeframe: string, taskIndex: number, totalTasks: number): string => {
    const today = new Date()
    let daysToAdd = 0

    switch (timeframe) {
      case "1-week":
        daysToAdd = Math.floor((taskIndex / totalTasks) * 7)
        break
      case "1-month":
        daysToAdd = Math.floor((taskIndex / totalTasks) * 30)
        break
      case "3-months":
        daysToAdd = Math.floor((taskIndex / totalTasks) * 90)
        break
      case "6-months":
        daysToAdd = Math.floor((taskIndex / totalTasks) * 180)
        break
      case "1-year":
        daysToAdd = Math.floor((taskIndex / totalTasks) * 365)
        break
    }

    const dueDate = new Date(today)
    dueDate.setDate(today.getDate() + daysToAdd)
    return dueDate.toISOString().split("T")[0]
  }

  const createGoal = async (goalData: {
    title: string
    description: string
    priority: number
    timeframe: string
    category: string
  }): Promise<Goal> => {
    setLoading(true)

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      title: goalData.title,
      description: goalData.description,
      priority: goalData.priority,
      timeframe: goalData.timeframe,
      category: goalData.category,
      status: "active",
      tasks: generateAITasks(goalData.title, goalData.category, goalData.timeframe),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setGoals((prev) => [...prev, newGoal])
    setLoading(false)
    return newGoal
  }

  const updateGoal = (goalId: string, updates: Partial<Goal>) => {
    setGoals((prev) => prev.map((goal) => (goal.id === goalId ? { ...goal, ...updates, updatedAt: new Date() } : goal)))
  }

  const deleteGoal = (goalId: string) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== goalId))
  }

  const addTaskToGoal = (goalId: string, taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, tasks: [...goal.tasks, newTask], updatedAt: new Date() } : goal,
      ),
    )
  }

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setGoals((prev) =>
      prev.map((goal) => ({
        ...goal,
        tasks: goal.tasks.map((task) => (task.id === taskId ? { ...task, ...updates, updatedAt: new Date() } : task)),
        updatedAt: new Date(),
      })),
    )
  }

  const deleteTask = (taskId: string) => {
    setGoals((prev) =>
      prev.map((goal) => ({
        ...goal,
        tasks: goal.tasks.filter((task) => task.id !== taskId),
        updatedAt: new Date(),
      })),
    )
  }

  const getAllTasks = (): Task[] => {
    return goals.flatMap((goal) => goal.tasks)
  }

  const getActiveGoalsCount = (): number => {
    return goals.filter((goal) => goal.status === "active").length
  }

  const getCompletedTasksCount = (): number => {
    return getAllTasks().filter((task) => task.completed).length
  }

  const getTotalTasksCount = (): number => {
    return getAllTasks().length
  }

  const getTasksForToday = (): Task[] => {
    const today = new Date().toISOString().split("T")[0]
    return getAllTasks().filter((task) => task.dueDate === today)
  }

  const getOverdueTasks = (): Task[] => {
    const today = new Date().toISOString().split("T")[0]
    return getAllTasks().filter((task) => task.dueDate < today && !task.completed)
  }

  return {
    goals,
    loading,
    createGoal,
    updateGoal,
    deleteGoal,
    addTaskToGoal,
    updateTask,
    deleteTask,
    getAllTasks,
    getActiveGoalsCount,
    getCompletedTasksCount,
    getTotalTasksCount,
    getTasksForToday,
    getOverdueTasks,
  }
}
