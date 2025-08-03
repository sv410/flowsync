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
  Mic,
  Volume2,
  Music,
  AudioWaveformIcon as Waveform,
  Download,
  Upload,
  Scissors,
  RotateCcw,
  Zap,
  Sparkles,
} from "lucide-react"
import { toast } from "sonner"

export default function AudioStudio() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([75])
  const [tempo, setTempo] = useState([120])
  const [pitch, setPitch] = useState([0])
  const [selectedGenre, setSelectedGenre] = useState("ambient")
  const [isGenerating, setIsGenerating] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const genres = [
    { id: "ambient", name: "Ambient", desc: "Atmospheric and calming" },
    { id: "electronic", name: "Electronic", desc: "Synthetic and modern" },
    { id: "acoustic", name: "Acoustic", desc: "Natural and organic" },
    { id: "cinematic", name: "Cinematic", desc: "Epic and dramatic" },
    { id: "jazz", name: "Jazz", desc: "Smooth and sophisticated" },
    { id: "rock", name: "Rock", desc: "Energetic and powerful" },
  ]

  const effects = [
    { id: "reverb", name: "Reverb", active: false },
    { id: "echo", name: "Echo", active: true },
    { id: "chorus", name: "Chorus", active: false },
    { id: "distortion", name: "Distortion", active: false },
    { id: "compressor", name: "Compressor", active: true },
    { id: "equalizer", name: "Equalizer", active: false },
  ]

  const handleRecord = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      toast.success("Recording started 🎤")
    } else {
      toast.success("Recording stopped ⏹️")
    }
  }

  const handlePlay = () => {
    setIsPlaying(!isPlaying)
    toast.success(isPlaying ? "Playback stopped" : "Playing audio 🎵")
  }

  const generateAudio = async () => {
    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
    toast.success("AI audio generated successfully! 🎶")
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b-4 border-black">
          <CardTitle className="flex items-center gap-2 text-2xl font-black">
            <Music className="h-6 w-6 text-purple-500" />
            Audio Studio
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-2 border-black font-bold">
              PRO
            </Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recording Controls */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              Recording
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Waveform Visualization */}
            <div className="h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-black flex items-center justify-center">
              <div className="flex items-end gap-1 h-16">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t transition-all duration-300 ${
                      isRecording ? "animate-pulse" : ""
                    }`}
                    style={{
                      height: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Recording Controls */}
            <div className="flex justify-center gap-3">
              <Button
                onClick={handleRecord}
                className={`rounded-full w-12 h-12 ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600 text-white animate-pulse"
                    : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                } border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
              >
                {isRecording ? <Square className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
              <Button
                onClick={handlePlay}
                variant="outline"
                className="rounded-full w-12 h-12 border-2 border-black bg-transparent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
            </div>

            {/* Volume Control */}
            <div className="space-y-2">
              <Label className="text-sm font-bold flex items-center gap-2">
                <Volume2 className="h-4 w-4" />
                Volume: {volume[0]}%
              </Label>
              <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-full" />
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label className="text-sm font-bold">Import Audio</Label>
              <Button
                onClick={handleFileUpload}
                variant="outline"
                className="w-full rounded-xl border-2 border-black font-bold bg-transparent"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    toast.success("Audio file uploaded successfully!")
                  }
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Audio Effects */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Waveform className="h-5 w-5" />
              Effects & Processing
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Tempo Control */}
            <div className="space-y-2">
              <Label className="text-sm font-bold">Tempo: {tempo[0]} BPM</Label>
              <Slider value={tempo} onValueChange={setTempo} min={60} max={200} step={1} className="w-full" />
            </div>

            {/* Pitch Control */}
            <div className="space-y-2">
              <Label className="text-sm font-bold">
                Pitch: {pitch[0] > 0 ? "+" : ""}
                {pitch[0]}
              </Label>
              <Slider value={pitch} onValueChange={setPitch} min={-12} max={12} step={1} className="w-full" />
            </div>

            {/* Effects Grid */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Audio Effects</Label>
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
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent">
                <Scissors className="h-4 w-4 mr-2" />
                Trim
              </Button>
              <Button variant="outline" className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent">
                <RotateCcw className="h-4 w-4 mr-2" />
                Undo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Generation */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              AI Audio Generation
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Genre Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Music Genre</Label>
              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger className="rounded-xl border-2 border-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((genre) => (
                    <SelectItem key={genre.id} value={genre.id}>
                      <div>
                        <div className="font-bold">{genre.name}</div>
                        <div className="text-xs text-gray-600">{genre.desc}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <Label className="text-sm font-bold">Duration</Label>
              <Input type="number" placeholder="30" className="rounded-xl border-2 border-black" />
              <p className="text-xs text-gray-600">Duration in seconds</p>
            </div>

            {/* Mood Tags */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Mood Tags</Label>
              <div className="flex flex-wrap gap-2">
                {["Energetic", "Calm", "Dark", "Bright", "Mysterious", "Uplifting"].map((mood) => (
                  <Badge
                    key={mood}
                    variant="outline"
                    className="cursor-pointer border-2 border-black rounded-full hover:bg-black hover:text-white"
                  >
                    {mood}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={generateAudio}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              {isGenerating ? (
                <>
                  <Zap className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Audio
                </>
              )}
            </Button>

            {/* Export */}
            <Button variant="outline" className="w-full rounded-xl border-2 border-black font-bold bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export Audio
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Audio Library */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            Audio Library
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
                value="favorites"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                Favorites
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
                  <Card key={i} className="border-2 border-black rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                        <Music className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm">Audio Track {i + 1}</h4>
                        <p className="text-xs text-gray-600">2:30 • Ambient</p>
                      </div>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="mt-6">
              <div className="text-center py-8">
                <Music className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">No Favorites Yet</h3>
                <p className="text-gray-600">Star your favorite audio tracks to see them here</p>
              </div>
            </TabsContent>

            <TabsContent value="generated" className="mt-6">
              <div className="text-center py-8">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">AI Generated Audio</h3>
                <p className="text-gray-600">Your AI-generated audio tracks will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
