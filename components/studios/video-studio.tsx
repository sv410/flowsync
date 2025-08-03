"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Play,
  Pause,
  Square,
  Video,
  Camera,
  Scissors,
  Palette,
  Download,
  Upload,
  RotateCcw,
  Zap,
  Sparkles,
  Film,
  Settings,
} from "lucide-react"
import { toast } from "sonner"

export default function VideoStudio() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [brightness, setBrightness] = useState([50])
  const [contrast, setContrast] = useState([50])
  const [saturation, setSaturation] = useState([50])
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [isGenerating, setIsGenerating] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const templates = [
    { id: "modern", name: "Modern", desc: "Clean and minimalist" },
    { id: "cinematic", name: "Cinematic", desc: "Movie-like quality" },
    { id: "vintage", name: "Vintage", desc: "Retro and nostalgic" },
    { id: "neon", name: "Neon", desc: "Vibrant and electric" },
    { id: "corporate", name: "Corporate", desc: "Professional look" },
    { id: "artistic", name: "Artistic", desc: "Creative and unique" },
  ]

  const effects = [
    { id: "blur", name: "Blur", active: false },
    { id: "sharpen", name: "Sharpen", active: true },
    { id: "vignette", name: "Vignette", active: false },
    { id: "grain", name: "Film Grain", active: false },
    { id: "glow", name: "Glow", active: true },
    { id: "chromatic", name: "Chromatic", active: false },
  ]

  const handleRecord = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      toast.success("Recording started 🎥")
    } else {
      toast.success("Recording stopped ⏹️")
    }
  }

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
    toast.success(isPlaying ? "Playback stopped" : "Playing video 🎬")
  }

  const generateVideo = async () => {
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 4000))
    setIsGenerating(false)
    toast.success("AI video generated successfully! 🎬")
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b-4 border-black">
          <CardTitle className="flex items-center gap-2 text-2xl font-black">
            <Video className="h-6 w-6 text-blue-500" />
            Video Studio
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-2 border-black font-bold">
              PRO
            </Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Preview & Controls */}
        <Card className="lg:col-span-2 border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Film className="h-5 w-5" />
              Video Preview
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Video Preview Area */}
            <div className="aspect-video bg-gradient-to-br from-gray-900 to-black rounded-xl border-2 border-black flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20" />
              <div className="text-center z-10">
                <Camera className="h-16 w-16 mx-auto mb-4 text-white/50" />
                <p className="text-white/70 font-bold">Video Preview Area</p>
                <p className="text-white/50 text-sm">Upload or record video to start editing</p>
              </div>

              {/* Recording Indicator */}
              {isRecording && (
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <span className="text-sm font-bold">REC</span>
                </div>
              )}
            </div>

            {/* Timeline */}
            <div className="space-y-2">
              <Label className="text-sm font-bold">Timeline</Label>
              <div className="h-16 bg-gray-100 rounded-xl border-2 border-black p-2">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">00:00 - 02:30</span>
                </div>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex justify-center gap-3">
              <Button
                onClick={handleRecord}
                className={`rounded-full w-12 h-12 ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600 text-white animate-pulse"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                } border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
              >
                {isRecording ? <Square className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
              </Button>
              <Button
                onClick={handlePlay}
                variant="outline"
                className="rounded-full w-12 h-12 border-2 border-black bg-transparent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
            </div>

            {/* File Upload */}
            <div className="flex gap-2">
              <Button
                onClick={handleFileUpload}
                variant="outline"
                className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Video
              </Button>
              <Button variant="outline" className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  toast.success("Video file uploaded successfully!")
                }
              }}
            />
          </CardContent>
        </Card>

        {/* Editing Tools */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Editing Tools
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="color" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/50 border-2 border-black rounded-xl p-1">
                <TabsTrigger
                  value="color"
                  className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold text-xs"
                >
                  <Palette className="h-3 w-3 mr-1" />
                  Color
                </TabsTrigger>
                <TabsTrigger
                  value="effects"
                  className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold text-xs"
                >
                  <Sparkles className="h-3 w-3 mr-1" />
                  Effects
                </TabsTrigger>
              </TabsList>

              <TabsContent value="color" className="space-y-4 mt-4">
                {/* Brightness */}
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Brightness: {brightness[0]}%</Label>
                  <Slider value={brightness} onValueChange={setBrightness} max={100} step={1} className="w-full" />
                </div>

                {/* Contrast */}
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Contrast: {contrast[0]}%</Label>
                  <Slider value={contrast} onValueChange={setContrast} max={100} step={1} className="w-full" />
                </div>

                {/* Saturation */}
                <div className="space-y-2">
                  <Label className="text-sm font-bold">Saturation: {saturation[0]}%</Label>
                  <Slider value={saturation} onValueChange={setSaturation} max={100} step={1} className="w-full" />
                </div>

                {/* Reset Button */}
                <Button variant="outline" className="w-full rounded-xl border-2 border-black font-bold bg-transparent">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </TabsContent>

              <TabsContent value="effects" className="space-y-4 mt-4">
                {/* Effects Grid */}
                <div className="grid grid-cols-2 gap-2">
                  {effects.map((effect) => (
                    <Button
                      key={effect.id}
                      variant={effect.active ? "default" : "outline"}
                      className={`rounded-xl border-2 border-black font-bold text-xs ${
                        effect.active ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white" : "bg-transparent"
                      }`}
                    >
                      {effect.name}
                    </Button>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full rounded-xl border-2 border-black font-bold bg-transparent"
                  >
                    <Scissors className="h-4 w-4 mr-2" />
                    Trim Video
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* AI Video Generation */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            AI Video Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Generation Settings */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold">Video Template</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger className="rounded-xl border-2 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        <div>
                          <div className="font-bold">{template.name}</div>
                          <div className="text-xs text-gray-600">{template.desc}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold">Duration (seconds)</Label>
                <Input type="number" placeholder="30" className="rounded-xl border-2 border-black" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold">Video Description</Label>
                <Input placeholder="Describe your video..." className="rounded-xl border-2 border-black" />
              </div>
            </div>

            {/* Style Options */}
            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-sm font-bold">Style Tags</Label>
                <div className="flex flex-wrap gap-2">
                  {["Dynamic", "Smooth", "Energetic", "Calm", "Professional", "Creative"].map((style) => (
                    <Badge
                      key={style}
                      variant="outline"
                      className="cursor-pointer border-2 border-black rounded-full hover:bg-black hover:text-white"
                    >
                      {style}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                onClick={generateVideo}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {isGenerating ? (
                  <>
                    <Zap className="h-4 w-4 mr-2 animate-spin" />
                    Generating Video...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate AI Video
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Video Library */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            Video Library
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs defaultValue="recent" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/50 border-2 border-black rounded-xl p-1">
              <TabsTrigger
                value="recent"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                Recent
              </TabsTrigger>
              <TabsTrigger
                value="projects"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                Projects
              </TabsTrigger>
              <TabsTrigger
                value="generated"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                AI Generated
              </TabsTrigger>
            </TabsList>

            <TabsContent value="recent" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="border-2 border-black rounded-xl overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                    <div className="p-3">
                      <h4 className="font-bold text-sm">Video Project {i + 1}</h4>
                      <p className="text-xs text-gray-600">2:30 • 1080p</p>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="projects" className="mt-6">
              <div className="text-center py-8">
                <Film className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">No Projects Yet</h3>
                <p className="text-gray-600">Create your first video project to get started</p>
              </div>
            </TabsContent>

            <TabsContent value="generated" className="mt-6">
              <div className="text-center py-8">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">AI Generated Videos</h3>
                <p className="text-gray-600">Your AI-generated videos will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
