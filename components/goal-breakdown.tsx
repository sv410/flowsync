"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import {
  Target,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle2,
  Circle,
  Loader2,
  Wand2,
  Trash2,
} from "lucide-react"
import { useGoals } from "@/hooks/use-goals"
import { toast } from "sonner"

export default function GoalBreakdown() {
  const { goals, loading, createGoal, updateGoal, deleteGoal, updateTask } = useGoals()
  const [goalText, setGoalText] = useState("")
  const [priority, setPriority] = useState([75])
  const [timeframe, setTimeframe] = useState("1-month")
  const [category, setCategory] = useState("Work")

  const handleAIBreakdown = async () => {
    if (!goalText.trim()) {
      toast.error("Please enter a goal description")
      return
    }

    try {
      const newGoal = await createGoal({
        title: goalText,
        description: goalText,
        priority: priority[0],
        timeframe,
        category,
      })

      toast.success("Goal created successfully with AI-generated tasks!")
      setGoalText("")
      setPriority([75])
    } catch (error) {
      toast.error("Failed to create goal")
    }
  }

  const toggleTaskComplete = (taskId: string) => {
    const task = goals.flatMap((g) => g.tasks).find((t) => t.id === taskId)
    if (task) {
      updateTask(taskId, { completed: !task.completed })
      toast.success(task.completed ? "Task marked as incomplete" : "Task completed!")
    }
  }

  const handleDeleteGoal = (goalId: string) => {
    deleteGoal(goalId)
    toast.success("Goal deleted successfully")
  }

  const getPriorityColor = (priority: number) => {
    if (priority >= 80) return "bg-red-500"
    if (priority >= 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Work":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "Personal":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "Health":
        return "bg-green-100 text-green-800 border-green-300"
      case "Learning":
        return "bg-orange-100 text-orange-800 border-orange-300"
      case "Finance":
        return "bg-emerald-100 text-emerald-800 border-emerald-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* Goal Input Section */}
      <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-6 w-6 text-purple-600" />
          <h2 className="text-2xl font-black">AI GOAL BREAKDOWN</h2>
          <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-2 border-black">
            <Sparkles className="h-3 w-3 text-white" />
            <span className="text-xs font-bold text-white">AI</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="font-bold mb-2 block">What's your goal?</Label>
            <Textarea
              placeholder="E.g., Launch a successful mobile app within 3 months, Learn Spanish fluently, Start a profitable side business..."
              className="min-h-[100px] border-2 border-black rounded-xl p-4 text-lg"
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label className="font-bold mb-2 block">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="border-2 border-black rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Work">Work</SelectItem>
                  <SelectItem value="Personal">Personal</SelectItem>
                  <SelectItem value="Health">Health</SelectItem>
                  <SelectItem value="Learning">Learning</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="font-bold mb-2 block">Timeframe</Label>
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="border-2 border-black rounded-xl">
                  <SelectValue placeholder="Select timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-week">1 Week</SelectItem>
                  <SelectItem value="1-month">1 Month</SelectItem>
                  <SelectItem value="3-months">3 Months</SelectItem>
                  <SelectItem value="6-months">6 Months</SelectItem>
                  <SelectItem value="1-year">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="font-bold mb-2 block">Priority Level: {priority[0]}%</Label>
              <div className="pt-2">
                <Slider value={priority} onValueChange={setPriority} max={100} step={5} className="w-full" />
              </div>
            </div>

            <div className="flex items-end">
              <Button
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                onClick={handleAIBreakdown}
                disabled={loading || !goalText.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Breaking Down...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4 mr-2" />
                    AI Breakdown
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Goals */}
      {goals.map((goal) => (
        <Card key={goal.id} className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-black">{goal.title.toUpperCase()}</h3>
              <Badge className={`${getCategoryColor(goal.category)} border-2 font-bold`}>{goal.category}</Badge>
              <Badge
                className={`${goal.status === "active" ? "bg-green-100 text-green-800 border-green-300" : "bg-gray-100 text-gray-800 border-gray-300"} border-2 font-bold`}
              >
                {goal.status}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-100 text-blue-800 border-2 border-blue-300 font-bold">
                {goal.tasks.filter((t) => t.completed).length} / {goal.tasks.length} Complete
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="border-2 border-black rounded-xl font-bold bg-transparent"
                onClick={() => handleDeleteGoal(goal.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {goal.tasks.map((task) => (
              <Card
                key={task.id}
                className={`border-2 border-black rounded-xl p-4 transition-all ${
                  task.completed ? "bg-green-50 opacity-75" : "bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <button onClick={() => toggleTaskComplete(task.id)} className="mt-1 transition-colors">
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className={`font-bold ${task.completed ? "line-through text-gray-500" : ""}`}>
                        {task.title}
                      </h4>
                      <Badge className={`${getCategoryColor(task.category)} border-2 font-bold text-xs`}>
                        {task.category}
                      </Badge>
                    </div>

                    <p className={`text-sm mb-3 ${task.completed ? "line-through text-gray-500" : "text-gray-600"}`}>
                      {task.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                        <span className="font-bold">{Math.round(task.priority)}% Priority</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{task.estimatedTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <Button className="bg-black text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Tasks
            </Button>
            <Button
              variant="outline"
              className="rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-transparent"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Optimize Plan
            </Button>
          </div>
        </Card>
      ))}

      {goals.length === 0 && (
        <Card className="border-4 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
          <Target className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-bold mb-2">No Goals Yet</h3>
          <p className="text-gray-600">Create your first goal above to get started with AI-powered task breakdown!</p>
        </Card>
      )}
    </div>
  )
}
