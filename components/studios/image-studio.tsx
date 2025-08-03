"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ImageIcon,
  Palette,
  Wand2,
  Download,
  Upload,
  RotateCcw,
  Zap,
  Sparkles,
  Crop,
  Filter,
  Brush,
  Layers,
} from "lucide-react"
import { toast } from "sonner"

export default function ImageStudio() {
  const [brightness, setBrightness] = useState([50])
  const [contrast, setContrast] = useState([50])
  const [saturation, setSaturation] = useState([50])
  const [selectedStyle, setSelectedStyle] = useState("photorealistic")
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const styles = [
    { id: "photorealistic", name: "Photorealistic", desc: "Realistic photography style" },
    { id: "artistic", name: "Artistic", desc: "Painterly and creative" },
    { id: "cartoon", name: "Cartoon", desc: "Animated and fun" },
    { id: "abstract", name: "Abstract", desc: "Modern and conceptual" },
    { id: "vintage", name: "Vintage", desc: "Retro and nostalgic" },
    { id: "minimalist", name: "Minimalist", desc: "Clean and simple" },
  ]

  const filters = [
    { id: "none", name: "None", active: true },
    { id: "sepia", name: "Sepia", active: false },
    { id: "bw", name: "B&W", active: false },
    { id: "warm", name: "Warm", active: false },
    { id: "cool", name: "Cool", active: false },
    { id: "dramatic", name: "Dramatic", active: false },
  ]

  const generateImage = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description for your image")
      return
    }

    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
    toast.success("AI image generated successfully! 🎨")
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b-4 border-black">
          <CardTitle className="flex items-center gap-2 text-2xl font-black">
            <ImageIcon className="h-6 w-6 text-green-500" />
            Image Studio
            <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white border-2 border-black font-bold">
              PRO
            </Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Image Canvas */}
        <Card className="lg:col-span-2 border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Canvas
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Image Preview Area */}
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl border-2 border-black flex items-center justify-center relative overflow-hidden">
              <div className="text-center">
                <ImageIcon className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 font-bold">Image Canvas</p>
                <p className="text-gray-500 text-sm">Upload an image or generate with AI</p>
              </div>
            </div>

            {/* Tools */}
            <div className="flex justify-center gap-2">
              <Button
                onClick={handleFileUpload}
                variant="outline"
                className="rounded-xl border-2 border-black font-bold bg-transparent"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
              <Button variant="outline" className="rounded-xl border-2 border-black font-bold bg-transparent">
                <Crop className="h-4 w-4 mr-2" />
                Crop
              </Button>
              <Button variant="outline" className="rounded-xl border-2 border-black font-bold bg-transparent">
                <Brush className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" className="rounded-xl border-2 border-black font-bold bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  toast.success("Image uploaded successfully!")
                }
              }}
            />
          </CardContent>
        </Card>

        {/* Editing Panel */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Adjustments
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="adjust" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/50 border-2 border-black rounded-xl p-1">
                <TabsTrigger
                  value="adjust"
                  className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold text-xs"
                >
                  <Palette className="h-3 w-3 mr-1" />
                  Adjust
                </TabsTrigger>
                <TabsTrigger
                  value="filters"
                  className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold text-xs"
                >
                  <Filter className="h-3 w-3 mr-1" />
                  Filters
                </TabsTrigger>
              </TabsList>

              <TabsContent value="adjust" className="space-y-4 mt-4">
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

              <TabsContent value="filters" className="space-y-4 mt-4">
                {/* Filters Grid */}
                <div className="grid grid-cols-2 gap-2">
                  {filters.map((filter) => (
                    <Button
                      key={filter.id}
                      variant={filter.active ? "default" : "outline"}
                      className={`rounded-xl border-2 border-black font-bold text-xs ${
                        filter.active ? "bg-gradient-to-r from-green-500 to-blue-500 text-white" : "bg-transparent"
                      }`}
                    >
                      {filter.name}
                    </Button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* AI Image Generation */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            AI Image Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Generation Settings */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold">Image Description</Label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the image you want to generate..."
                  className="rounded-xl border-2 border-black resize-none"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold">Art Style</Label>
                <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                  <SelectTrigger className="rounded-xl border-2 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {styles.map((style) => (
                      <SelectItem key={style.id} value={style.id}>
                        <div>
                          <div className="font-bold">{style.name}</div>
                          <div className="text-xs text-gray-600">{style.desc}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-bold">Image Size</Label>
                <Select defaultValue="1024x1024">
                  <SelectTrigger className="rounded-xl border-2 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="512x512">512 × 512 (Square)</SelectItem>
                    <SelectItem value="1024x1024">1024 × 1024 (Square)</SelectItem>
                    <SelectItem value="1024x768">1024 × 768 (Landscape)</SelectItem>
                    <SelectItem value="768x1024">768 × 1024 (Portrait)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Style Options */}
            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-sm font-bold">Style Modifiers</Label>
                <div className="flex flex-wrap gap-2">
                  {["Detailed", "Colorful", "Dramatic", "Soft", "Sharp", "Moody"].map((modifier) => (
                    <Badge
                      key={modifier}
                      variant="outline"
                      className="cursor-pointer border-2 border-black rounded-full hover:bg-black hover:text-white"
                    >
                      {modifier}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                onClick={generateImage}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {isGenerating ? (
                  <>
                    <Zap className="h-4 w-4 mr-2 animate-spin" />
                    Generating Image...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4 mr-2" />
                    Generate AI Image
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Gallery */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Image Gallery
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
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="border-2 border-black rounded-xl overflow-hidden aspect-square">
                    <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center">
                      <ImageIcon className="h-8 w-8 text-white" />
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="mt-6">
              <div className="text-center py-8">
                <ImageIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">No Favorites Yet</h3>
                <p className="text-gray-600">Star your favorite images to see them here</p>
              </div>
            </TabsContent>

            <TabsContent value="generated" className="mt-6">
              <div className="text-center py-8">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">AI Generated Images</h3>
                <p className="text-gray-600">Your AI-generated images will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
