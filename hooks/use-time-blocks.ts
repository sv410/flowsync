"use client"

import { useState, useEffect } from "react"

export interface TimeBlock {
  id: string
  title: string
  startTime: string
  endTime: string
  date: string
  category: string
  color: string
  description?: string
  taskId?: string
  createdAt: Date
  updatedAt: Date
}

export function useTimeBlocks() {
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date())

  // Load time blocks from localStorage on mount
  useEffect(() => {
    const savedBlocks = localStorage.getItem("tasktuner-timeblocks")
    if (savedBlocks) {
      try {
        const parsed = JSON.parse(savedBlocks)
        setTimeBlocks(
          parsed.map((block: any) => ({
            ...block,
            createdAt: new Date(block.createdAt),
            updatedAt: new Date(block.updatedAt),
          })),
        )
      } catch (error) {
        console.error("Error loading time blocks:", error)
      }
    } else {
      // Initialize with sample data
      initializeSampleBlocks()
    }
  }, [])

  // Save time blocks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasktuner-timeblocks", JSON.stringify(timeBlocks))
  }, [timeBlocks])

  const initializeSampleBlocks = () => {
    const today = new Date().toISOString().split("T")[0]
    const sampleBlocks: TimeBlock[] = [
      {
        id: "block-1",
        title: "Morning Routine",
        startTime: "07:00",
        endTime: "08:00",
        date: today,
        category: "Personal",
        color: "bg-gradient-to-r from-yellow-400 to-orange-400",
        description: "Exercise, meditation, and breakfast",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "block-2",
        title: "Deep Work - Project Planning",
        startTime: "09:00",
        endTime: "11:00",
        date: today,
        category: "Work",
        color: "bg-gradient-to-r from-blue-500 to-purple-500",
        description: "Focus time for important project work",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "block-3",
        title: "Team Meeting",
        startTime: "11:30",
        endTime: "12:30",
        date: today,
        category: "Work",
        color: "bg-gradient-to-r from-green-500 to-teal-500",
        description: "Weekly team sync and updates",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "block-4",
        title: "Lunch Break",
        startTime: "12:30",
        endTime: "13:30",
        date: today,
        category: "Break",
        color: "bg-gradient-to-r from-pink-400 to-rose-400",
        description: "Lunch and relaxation time",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "block-5",
        title: "Gym Workout",
        startTime: "18:00",
        endTime: "19:30",
        date: today,
        category: "Health",
        color: "bg-gradient-to-r from-red-500 to-pink-500",
        description: "Strength training and cardio",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    setTimeBlocks(sampleBlocks)
  }

  const createTimeBlock = (blockData: Omit<TimeBlock, "id" | "createdAt" | "updatedAt">) => {
    const newBlock: TimeBlock = {
      ...blockData,
      id: `block-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setTimeBlocks((prev) => [...prev, newBlock])
    return newBlock
  }

  const updateTimeBlock = (blockId: string, updates: Partial<TimeBlock>) => {
    setTimeBlocks((prev) =>
      prev.map((block) => (block.id === blockId ? { ...block, ...updates, updatedAt: new Date() } : block)),
    )
  }

  const deleteTimeBlock = (blockId: string) => {
    setTimeBlocks((prev) => prev.filter((block) => block.id !== blockId))
  }

  const getBlocksForDate = (date: string): TimeBlock[] => {
    return timeBlocks.filter((block) => block.date === date)
  }

  const getBlocksForDateRange = (startDate: string, endDate: string): TimeBlock[] => {
    return timeBlocks.filter((block) => block.date >= startDate && block.date <= endDate)
  }

  const moveBlock = (blockId: string, newStartTime: string, newEndTime: string, newDate?: string) => {
    updateTimeBlock(blockId, {
      startTime: newStartTime,
      endTime: newEndTime,
      ...(newDate && { date: newDate }),
    })
  }

  const duplicateBlock = (blockId: string, newDate: string) => {
    const originalBlock = timeBlocks.find((block) => block.id === blockId)
    if (originalBlock) {
      createTimeBlock({
        ...originalBlock,
        date: newDate,
        title: `${originalBlock.title} (Copy)`,
      })
    }
  }

  const getTimeStats = (date: string) => {
    const blocks = getBlocksForDate(date)
    const categories = blocks.reduce(
      (acc, block) => {
        const duration = calculateDuration(block.startTime, block.endTime)
        acc[block.category] = (acc[block.category] || 0) + duration
        return acc
      },
      {} as Record<string, number>,
    )

    return {
      totalBlocks: blocks.length,
      totalTime: Object.values(categories).reduce((sum, time) => sum + time, 0),
      categories,
    }
  }

  const calculateDuration = (startTime: string, endTime: string): number => {
    const [startHour, startMin] = startTime.split(":").map(Number)
    const [endHour, endMin] = endTime.split(":").map(Number)

    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin

    return (endMinutes - startMinutes) / 60 // Return hours
  }

  return {
    timeBlocks,
    selectedDate,
    setSelectedDate,
    createTimeBlock,
    updateTimeBlock,
    deleteTimeBlock,
    getBlocksForDate,
    getBlocksForDateRange,
    moveBlock,
    duplicateBlock,
    getTimeStats,
    calculateDuration,
  }
}
