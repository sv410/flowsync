"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Calendar, Clock, Target, CheckCircle2, Circle, Filter, SortAsc, Bell, Trash2 } from "lucide-react"
import { useGoals } from "@/hooks/use-goals"
import { toast } from "sonner"

export default function TaskPlanner() {
  const { goals, addTaskToGoal, updateTask, deleteTask, getAllTasks } = useGoals()
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    category: "Work",
    dueDate: "",
    estimatedTime: "1 hour",
    urgency: [50],
    importance: [50],
    goalId: "",
  })

  const [filterCategory, setFilterCategory] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("priority")
  const [activeTab, setActiveTab] = useState("today")

  const allTasks = getAllTasks()

  const addTask = () => {
    if (!newTask.title.trim()) {
      toast.error("Please enter a task title")
      return
    }

    if (!newTask.goalId) {
      toast.error("Please select a goal for this task")
      return
    }

    const priority = (newTask.urgency[0] + newTask.importance[0]) / 2

    addTaskToGoal(newTask.goalId, {
      title: newTask.title,
      description: newTask.description,
      priority,
      urgency: newTask.urgency[0],
      importance: newTask.importance[0],
      category: newTask.category,
      dueDate: newTask.dueDate || new Date().toISOString().split("T")[0],
      estimatedTime: newTask.estimatedTime,
      completed: false,
    })

    toast.success("Task added successfully!")

    setNewTask({
      title: "",
      description: "",
      category: "Work",
      dueDate: "",
      estimatedTime: "1 hour",
      urgency: [50],
      importance: [50],
      goalId: "",
    })
  }

  const toggleTask = (taskId: string) => {
    const task = allTasks.find((t) => t.id === taskId)
    if (task) {
      updateTask(taskId, { completed: !task.completed })
      toast.success(task.completed ? "Task marked as incomplete" : "Task completed!")
    }
  }

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId)
    toast.success("Task deleted successfully")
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
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = allTasks

    // Filter by tab
    const today = new Date().toISOString().split("T")[0]
    const weekFromNow = new Date()
    weekFromNow.setDate(weekFromNow.getDate() + 7)
    const weekFromNowString = weekFromNow.toISOString().split("T")[0]

    if (activeTab === "today") {
      filtered = filtered.filter((task) => task.dueDate === today)
    } else if (activeTab === "week") {
      filtered = filtered.filter((task) => task.dueDate >= today && task.dueDate <= weekFromNowString)
    }

    // Filter by category
    if (filterCategory !== "all") {
      filtered = filtered.filter((task) => task.category === filterCategory)
    }

    // Filter by status
    if (filterStatus === "completed") {
      filtered = filtered.filter((task) => task.completed)
    } else if (filterStatus === "pending") {
      filtered = filtered.filter((task) => !task.completed)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "priority":
          return b.priority - a.priority
        case "dueDate":
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        case "category":
          return a.category.localeCompare(b.category)
        case "urgency":
          return b.urgency - a.urgency
        case "importance":
          return b.importance - a.importance
        default:
          return 0
      }
    })

    return filtered
  }, [allTasks, activeTab, filterCategory, filterStatus, sortBy])

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
          <TabsTrigger
            value="today"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            Today ({allTasks.filter((t) => t.dueDate === new Date().toISOString().split("T")[0]).length})
          </TabsTrigger>
          <TabsTrigger
            value="week"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            This Week (
            {
              allTasks.filter((t) => {
                const today = new Date().toISOString().split("T")[0]
                const weekFromNow = new Date()
                weekFromNow.setDate(weekFromNow.getDate() + 7)
                return t.dueDate >= today && t.dueDate <= weekFromNow.toISOString().split("T")[0]
              }).length
            }
            )
          </TabsTrigger>
          <TabsTrigger
            value="all"
            className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
          >
            All Tasks ({allTasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {/* Add New Task */}
          <Card className="border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5" />
              ADD NEW TASK
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="font-bold mb-2 block">Task Title</Label>
                  <Input
                    placeholder="What needs to be done?"
                    className="border-2 border-black rounded-xl"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  />
                </div>

                <div>
                  <Label className="font-bold mb-2 block">Assign to Goal</Label>
                  <Select value={newTask.goalId} onValueChange={(value) => setNewTask({ ...newTask, goalId: value })}>
                    <SelectTrigger className="border-2 border-black rounded-xl">
                      <SelectValue placeholder="Select a goal" />
                    </SelectTrigger>
                    <SelectContent>
                      {goals.map((goal) => (
                        <SelectItem key={goal.id} value={goal.id}>
                          {goal.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="font-bold mb-2 block">Description (Optional)</Label>
                <Input
                  placeholder="Add more details about this task..."
                  className="border-2 border-black rounded-xl"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="font-bold mb-2 block">Category</Label>
                  <Select
                    value={newTask.category}
                    onValueChange={(value) => setNewTask({ ...newTask, category: value })}
                  >
                    <SelectTrigger className="border-2 border-black rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Work">Work</SelectItem>
                      <SelectItem value="Personal">Personal</SelectItem>
                      <SelectItem value="Health">Health</SelectItem>
                      <SelectItem value="Learning">Learning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="font-bold mb-2 block">Due Date</Label>
                  <Input
                    type="date"
                    className="border-2 border-black rounded-xl"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  />
                </div>

                <div>
                  <Label className="font-bold mb-2 block">Estimated Time</Label>
                  <Select
                    value={newTask.estimatedTime}
                    onValueChange={(value) => setNewTask({ ...newTask, estimatedTime: value })}
                  >
                    <SelectTrigger className="border-2 border-black rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15 minutes">15 minutes</SelectItem>
                      <SelectItem value="30 minutes">30 minutes</SelectItem>
                      <SelectItem value="1 hour">1 hour</SelectItem>
                      <SelectItem value="2 hours">2 hours</SelectItem>
                      <SelectItem value="3+ hours">3+ hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Priority Tuners */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="font-bold mb-2 block">Urgency: {newTask.urgency[0]}%</Label>
                  <div className="pt-2">
                    <Slider
                      value={newTask.urgency}
                      onValueChange={(value) => setNewTask({ ...newTask, urgency: value })}
                      max={100}
                      step={5}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Can wait</span>
                    <span>Urgent</span>
                  </div>
                </div>

                <div>
                  <Label className="font-bold mb-2 block">Importance: {newTask.importance[0]}%</Label>
                  <div className="pt-2">
                    <Slider
                      value={newTask.importance}
                      onValueChange={(value) => setNewTask({ ...newTask, importance: value })}
                      max={100}
                      step={5}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Nice to have</span>
                    <span>Critical</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={addTask}
                disabled={!newTask.title.trim() || !newTask.goalId}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            </div>
          </Card>

          {/* Task List Controls */}
          <Card className="border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <Label className="font-bold">Category:</Label>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-32 border-2 border-black rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Work">Work</SelectItem>
                    <SelectItem value="Personal">Personal</SelectItem>
                    <SelectItem value="Health">Health</SelectItem>
                    <SelectItem value="Learning">Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <Label className="font-bold">Status:</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32 border-2 border-black rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <SortAsc className="h-4 w-4" />
                <Label className="font-bold">Sort:</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-32 border-2 border-black rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority">Priority</SelectItem>
                    <SelectItem value="dueDate">Due Date</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                    <SelectItem value="urgency">Urgency</SelectItem>
                    <SelectItem value="importance">Importance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="ml-auto">
                <Badge className="bg-blue-100 text-blue-800 border-2 border-blue-300 font-bold">
                  {filteredAndSortedTasks.filter((t) => !t.completed).length} Active Tasks
                </Badge>
              </div>
            </div>
          </Card>

          {/* Task List */}
          <div className="space-y-4">
            {filteredAndSortedTasks.length === 0 ? (
              <Card className="border-4 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
                <Target className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold mb-2">No Tasks Found</h3>
                <p className="text-gray-600">
                  {activeTab === "today"
                    ? "No tasks scheduled for today. Add a task above to get started!"
                    : activeTab === "week"
                      ? "No tasks scheduled for this week. Create some tasks to stay productive!"
                      : "No tasks match your current filters. Try adjusting the filters above."}
                </p>
              </Card>
            ) : (
              filteredAndSortedTasks.map((task) => (
                <Card
                  key={task.id}
                  className={`border-2 border-black rounded-xl p-4 transition-all ${
                    task.completed ? "bg-green-50 opacity-75" : "bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleTask(task.id)} className="mt-1 transition-colors">
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className={`font-bold ${task.completed ? "line-through text-gray-500" : ""}`}>
                          {task.title}
                        </h3>
                        <Badge className={`${getCategoryColor(task.category)} border-2 font-bold text-xs`}>
                          {task.category}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                          <span className="text-xs font-bold">{Math.round(task.priority)}%</span>
                        </div>
                      </div>

                      {task.description && (
                        <p
                          className={`text-sm mb-2 ${task.completed ? "line-through text-gray-500" : "text-gray-600"}`}
                        >
                          {task.description}
                        </p>
                      )}

                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{task.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-3 w-3" />
                          <span>
                            U:{task.urgency}% I:{task.importance}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-2 border-black rounded-xl font-bold bg-transparent"
                      >
                        <Bell className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-2 border-black rounded-xl font-bold bg-transparent text-red-600 hover:bg-red-50"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
