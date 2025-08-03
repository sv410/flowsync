"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  Calendar,
  Clock,
  Plus,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Briefcase,
  Dumbbell,
  BookOpen,
  Users,
  Edit,
  Trash2,
} from "lucide-react"
import { useTimeBlocks } from "@/hooks/use-time-blocks"
import { toast } from "sonner"

const categoryIcons = {
  Personal: Coffee,
  Work: Briefcase,
  Health: Dumbbell,
  Learning: BookOpen,
  Meeting: Users,
  Break: Coffee,
}

const categoryColors = {
  Personal: "bg-gradient-to-r from-yellow-400 to-orange-400",
  Work: "bg-gradient-to-r from-blue-500 to-purple-500",
  Health: "bg-gradient-to-r from-red-500 to-pink-500",
  Learning: "bg-gradient-to-r from-indigo-500 to-blue-500",
  Meeting: "bg-gradient-to-r from-green-500 to-teal-500",
  Break: "bg-gradient-to-r from-pink-400 to-rose-400",
}

export default function TimeBlocking() {
  const {
    timeBlocks,
    selectedDate,
    setSelectedDate,
    createTimeBlock,
    updateTimeBlock,
    deleteTimeBlock,
    getBlocksForDate,
    getTimeStats,
  } = useTimeBlocks()

  const [viewMode, setViewMode] = useState("day")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingBlock, setEditingBlock] = useState<any>(null)
  const [newBlock, setNewBlock] = useState({
    title: "",
    startTime: "09:00",
    endTime: "10:00",
    category: "Work",
    description: "",
  })

  const hours = Array.from({ length: 24 }, (_, i) => i)
  const currentDateString = selectedDate.toISOString().split("T")[0]
  const todayBlocks = getBlocksForDate(currentDateString)
  const timeStats = getTimeStats(currentDateString)

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate)
    if (direction === "prev") {
      newDate.setDate(newDate.getDate() - 1)
    } else {
      newDate.setDate(newDate.getDate() + 1)
    }
    setSelectedDate(newDate)
  }

  const getBlockPosition = (startTime: string, endTime: string) => {
    const [startHour, startMin] = startTime.split(":").map(Number)
    const [endHour, endMin] = endTime.split(":").map(Number)

    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin
    const duration = endMinutes - startMinutes

    const top = (startMinutes / 60) * 60 // 60px per hour
    const height = (duration / 60) * 60

    return { top, height }
  }

  const handleAddBlock = () => {
    if (!newBlock.title.trim()) {
      toast.error("Please enter a title for the time block")
      return
    }

    if (newBlock.startTime >= newBlock.endTime) {
      toast.error("End time must be after start time")
      return
    }

    createTimeBlock({
      title: newBlock.title,
      startTime: newBlock.startTime,
      endTime: newBlock.endTime,
      date: currentDateString,
      category: newBlock.category,
      color: categoryColors[newBlock.category as keyof typeof categoryColors],
      description: newBlock.description,
    })

    toast.success("Time block added successfully!")
    setIsAddDialogOpen(false)
    setNewBlock({
      title: "",
      startTime: "09:00",
      endTime: "10:00",
      category: "Work",
      description: "",
    })
  }

  const handleEditBlock = (block: any) => {
    setEditingBlock(block)
    setNewBlock({
      title: block.title,
      startTime: block.startTime,
      endTime: block.endTime,
      category: block.category,
      description: block.description || "",
    })
    setIsAddDialogOpen(true)
  }

  const handleUpdateBlock = () => {
    if (!editingBlock) return

    if (!newBlock.title.trim()) {
      toast.error("Please enter a title for the time block")
      return
    }

    if (newBlock.startTime >= newBlock.endTime) {
      toast.error("End time must be after start time")
      return
    }

    updateTimeBlock(editingBlock.id, {
      title: newBlock.title,
      startTime: newBlock.startTime,
      endTime: newBlock.endTime,
      category: newBlock.category,
      color: categoryColors[newBlock.category as keyof typeof categoryColors],
      description: newBlock.description,
    })

    toast.success("Time block updated successfully!")
    setIsAddDialogOpen(false)
    setEditingBlock(null)
    setNewBlock({
      title: "",
      startTime: "09:00",
      endTime: "10:00",
      category: "Work",
      description: "",
    })
  }

  const handleDeleteBlock = (blockId: string) => {
    deleteTimeBlock(blockId)
    toast.success("Time block deleted successfully!")
  }

  const resetDialog = () => {
    setEditingBlock(null)
    setNewBlock({
      title: "",
      startTime: "09:00",
      endTime: "10:00",
      category: "Work",
      description: "",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-black">TIME BLOCKING</h2>
          </div>

          <div className="flex items-center gap-3">
            <Select value={viewMode} onValueChange={setViewMode}>
              <SelectTrigger className="w-32 border-2 border-black rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Day View</SelectItem>
                <SelectItem value="week">Week View</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="border-2 border-black rounded-xl bg-transparent"
                onClick={() => navigateDate("prev")}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="px-4 py-2 bg-white border-2 border-black rounded-xl font-bold min-w-[200px] text-center">
                {formatDate(selectedDate)}
              </div>

              <Button
                variant="outline"
                size="icon"
                className="border-2 border-black rounded-xl bg-transparent"
                onClick={() => navigateDate("next")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <Dialog
              open={isAddDialogOpen}
              onOpenChange={(open) => {
                setIsAddDialogOpen(open)
                if (!open) resetDialog()
              }}
            >
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Block
                </Button>
              </DialogTrigger>
              <DialogContent className="border-4 border-black rounded-xl">
                <DialogHeader>
                  <DialogTitle className="text-xl font-black">
                    {editingBlock ? "EDIT TIME BLOCK" : "ADD TIME BLOCK"}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="font-bold mb-2 block">Title</Label>
                    <Input
                      placeholder="What will you be doing?"
                      className="border-2 border-black rounded-xl"
                      value={newBlock.title}
                      onChange={(e) => setNewBlock({ ...newBlock, title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-bold mb-2 block">Start Time</Label>
                      <Input
                        type="time"
                        className="border-2 border-black rounded-xl"
                        value={newBlock.startTime}
                        onChange={(e) => setNewBlock({ ...newBlock, startTime: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label className="font-bold mb-2 block">End Time</Label>
                      <Input
                        type="time"
                        className="border-2 border-black rounded-xl"
                        value={newBlock.endTime}
                        onChange={(e) => setNewBlock({ ...newBlock, endTime: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="font-bold mb-2 block">Category</Label>
                    <Select
                      value={newBlock.category}
                      onValueChange={(value) => setNewBlock({ ...newBlock, category: value })}
                    >
                      <SelectTrigger className="border-2 border-black rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Work">Work</SelectItem>
                        <SelectItem value="Personal">Personal</SelectItem>
                        <SelectItem value="Health">Health</SelectItem>
                        <SelectItem value="Learning">Learning</SelectItem>
                        <SelectItem value="Meeting">Meeting</SelectItem>
                        <SelectItem value="Break">Break</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="font-bold mb-2 block">Description (Optional)</Label>
                    <Input
                      placeholder="Add more details..."
                      className="border-2 border-black rounded-xl"
                      value={newBlock.description}
                      onChange={(e) => setNewBlock({ ...newBlock, description: e.target.value })}
                    />
                  </div>

                  <Button
                    onClick={editingBlock ? handleUpdateBlock : handleAddBlock}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {editingBlock ? "Update Block" : "Add Block"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </Card>

      {/* Time Blocks Calendar */}
      <Card className="border-4 border-black rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 text-white">
          <h3 className="text-xl font-bold">Daily Schedule</h3>
          <p className="text-indigo-100">Click on blocks to edit or delete them</p>
        </div>

        <div className="p-6 bg-white">
          <div className="relative">
            {/* Time Grid */}
            <div className="grid grid-cols-[80px_1fr] gap-0">
              {/* Time Labels */}
              <div className="space-y-0">
                {hours.map((hour) => (
                  <div
                    key={hour}
                    className="h-[60px] flex items-start justify-end pr-4 text-sm font-bold text-gray-500"
                  >
                    {hour.toString().padStart(2, "0")}:00
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="relative border-l-2 border-gray-200">
                {/* Hour Lines */}
                {hours.map((hour) => (
                  <div key={hour} className="h-[60px] border-b border-gray-100"></div>
                ))}

                {/* Time Blocks */}
                {todayBlocks.map((block) => {
                  const { top, height } = getBlockPosition(block.startTime, block.endTime)
                  const IconComponent = categoryIcons[block.category as keyof typeof categoryIcons] || Briefcase

                  return (
                    <div
                      key={block.id}
                      className={`absolute left-2 right-2 ${block.color} rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-3 cursor-pointer hover:scale-105 transition-transform group`}
                      style={{
                        top: `${top}px`,
                        height: `${height}px`,
                        minHeight: "40px",
                      }}
                      onClick={() => handleEditBlock(block)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <IconComponent className="h-4 w-4 text-white" />
                          <span className="font-bold text-white text-sm">{block.title}</span>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleEditBlock(block)
                            }}
                            className="p-1 bg-white/20 rounded hover:bg-white/30"
                          >
                            <Edit className="h-3 w-3 text-white" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteBlock(block.id)
                            }}
                            className="p-1 bg-white/20 rounded hover:bg-red-500"
                          >
                            <Trash2 className="h-3 w-3 text-white" />
                          </button>
                        </div>
                      </div>
                      <div className="text-xs text-white/90">
                        {block.startTime} - {block.endTime}
                      </div>
                      {block.description && <div className="text-xs text-white/80 mt-1">{block.description}</div>}
                      <Badge className="mt-1 bg-white/20 text-white border-white/30 text-xs">{block.category}</Badge>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-blue-600">{Math.round(timeStats.categories.Work || 0)}h</div>
              <div className="text-sm font-bold text-gray-600">Work Time</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-green-600">
                {Math.round((timeStats.categories.Break || 0) + (timeStats.categories.Personal || 0))}h
              </div>
              <div className="text-sm font-bold text-gray-600">Break Time</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-red-600">{Math.round(timeStats.categories.Health || 0)}h</div>
              <div className="text-sm font-bold text-gray-600">Health Time</div>
            </div>
          </div>
        </Card>

        <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-black text-indigo-600">
                {Math.round(timeStats.categories.Learning || 0)}h
              </div>
              <div className="text-sm font-bold text-gray-600">Learning Time</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
