"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  Sparkles,
  ImageIcon,
  Video,
  Music,
  Type,
  Palette,
  Zap,
  Download,
  Share,
  Eye,
  Clock,
  Target,
} from "lucide-react"
import { toast } from "sonner"

export default function ContentCreator() {
  const [content, setContent] = useState("")
  const [platform, setPlatform] = useState("instagram")
  const [tone, setTone] = useState("professional")
  const [creativity, setCreativity] = useState([70])
  const [includeHashtags, setIncludeHashtags] = useState(true)
  const [includeEmojis, setIncludeEmojis] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)

  const platforms = [
    { id: "instagram", name: "Instagram", icon: "📷", color: "from-purple-500 to-pink-500" },
    { id: "twitter", name: "Twitter", icon: "🐦", color: "from-blue-400 to-blue-600" },
    { id: "linkedin", name: "LinkedIn", icon: "💼", color: "from-blue-600 to-blue-800" },
    { id: "tiktok", name: "TikTok", icon: "🎵", color: "from-black to-gray-800" },
    { id: "youtube", name: "YouTube", icon: "📺", color: "from-red-500 to-red-700" },
  ]

  const tones = [
    { id: "professional", name: "Professional", desc: "Formal and business-like" },
    { id: "casual", name: "Casual", desc: "Friendly and relaxed" },
    { id: "humorous", name: "Humorous", desc: "Funny and entertaining" },
    { id: "inspirational", name: "Inspirational", desc: "Motivating and uplifting" },
    { id: "educational", name: "Educational", desc: "Informative and teaching" },
  ]

  const generateContent = async () => {
    setIsGenerating(true)

    // Simulate AI content generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const sampleContent = {
      instagram:
        "🌟 Transform your productivity with FlowSync! ✨ Our AI-powered task planner helps you break down big goals into actionable steps. Ready to sync your flow? 🚀 #ProductivityHack #FlowSync #TaskManagement #AITools #GetThingsDone",
      twitter:
        "Just discovered FlowSync 🚀 This AI-powered task planner is a game-changer! Breaks down complex goals into simple, actionable tasks. Perfect for busy professionals who want to stay organized 📊 #ProductivityTips #FlowSync #AIProductivity",
      linkedin:
        "Excited to share my experience with FlowSync - an innovative AI-powered task management platform that's revolutionizing how we approach productivity. The intelligent goal breakdown feature has helped me achieve 40% more of my quarterly objectives. Highly recommend for professionals looking to optimize their workflow! #ProductivityTools #AIInnovation #TaskManagement #ProfessionalDevelopment",
      tiktok:
        "POV: You found the perfect productivity app 🎯 FlowSync uses AI to break down your big scary goals into tiny, doable tasks ✨ No more overwhelm, just pure productivity vibes! Who else needs this? 🙋‍♀️ #ProductivityTok #FlowSync #TaskPlanner #StudyTok #LifeHacks",
      youtube:
        "In today's video, I'm sharing my complete review of FlowSync - the AI-powered task planner that's been transforming my productivity game! From intelligent goal breakdown to advanced analytics, this tool has everything you need to stay organized and achieve your goals. Don't forget to like and subscribe for more productivity content! #FlowSync #ProductivityReview #TaskManagement",
    }

    setContent(sampleContent[platform as keyof typeof sampleContent] || sampleContent.instagram)
    setIsGenerating(false)
    toast.success("Content generated successfully! ✨")
  }

  const selectedPlatform = platforms.find((p) => p.id === platform)

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b-4 border-black">
          <CardTitle className="flex items-center gap-2 text-2xl font-black">
            <Sparkles className="h-6 w-6 text-purple-500" />
            AI Content Creator
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black border-2 border-black font-bold">
              POWERED BY AI
            </Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Configuration Panel */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Content Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Platform Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Target Platform</Label>
              <div className="grid grid-cols-2 gap-2">
                {platforms.map((p) => (
                  <Button
                    key={p.id}
                    variant={platform === p.id ? "default" : "outline"}
                    className={`justify-start gap-2 rounded-xl border-2 border-black font-bold ${
                      platform === p.id ? `bg-gradient-to-r ${p.color} text-white` : "bg-transparent"
                    }`}
                    onClick={() => setPlatform(p.id)}
                  >
                    <span>{p.icon}</span>
                    {p.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Tone Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Content Tone</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger className="rounded-xl border-2 border-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tones.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-xs text-gray-600">{t.desc}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Creativity Level */}
            <div className="space-y-3">
              <Label className="text-sm font-bold">Creativity Level: {creativity[0]}%</Label>
              <Slider value={creativity} onValueChange={setCreativity} max={100} step={10} className="w-full" />
              <div className="flex justify-between text-xs text-gray-600">
                <span>Conservative</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-bold">Include Hashtags</Label>
                <Switch checked={includeHashtags} onCheckedChange={setIncludeHashtags} />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm font-bold">Include Emojis</Label>
                <Switch checked={includeEmojis} onCheckedChange={setIncludeEmojis} />
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={generateContent}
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
                  Generate Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Content Preview */}
        <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader className="border-b-2 border-black">
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Content Preview
              {selectedPlatform && (
                <Badge
                  className={`bg-gradient-to-r ${selectedPlatform.color} text-white border-2 border-black font-bold`}
                >
                  {selectedPlatform.icon} {selectedPlatform.name}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Generated content will appear here..."
                className="min-h-[200px] rounded-xl border-2 border-black resize-none"
              />

              {content && (
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{content.length} characters</span>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Est. read time: {Math.ceil(content.split(" ").length / 200)} min</span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent"
                  disabled={!content}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl border-2 border-black font-bold bg-transparent"
                  disabled={!content}
                >
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Studio Tabs */}
      <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader className="border-b-2 border-black">
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Creative Studios
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs defaultValue="text" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-white/50 border-2 border-black rounded-xl p-1">
              <TabsTrigger
                value="text"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                <Type className="h-4 w-4 mr-2" />
                Text
              </TabsTrigger>
              <TabsTrigger
                value="image"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                <ImageIcon className="h-4 w-4 mr-2" />
                Image
              </TabsTrigger>
              <TabsTrigger
                value="video"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                <Video className="h-4 w-4 mr-2" />
                Video
              </TabsTrigger>
              <TabsTrigger
                value="audio"
                className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
              >
                <Music className="h-4 w-4 mr-2" />
                Audio
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="mt-6">
              <div className="text-center py-8">
                <Type className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">Text Studio</h3>
                <p className="text-gray-600 mb-4">Advanced text editing and formatting tools</p>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl border-2 border-black font-bold">
                  Open Text Studio
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="image" className="mt-6">
              <div className="text-center py-8">
                <ImageIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">Image Studio</h3>
                <p className="text-gray-600 mb-4">AI-powered image generation and editing</p>
                <Button className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl border-2 border-black font-bold">
                  Open Image Studio
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="video" className="mt-6">
              <div className="text-center py-8">
                <Video className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">Video Studio</h3>
                <p className="text-gray-600 mb-4">Professional video editing and effects</p>
                <Button className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold">
                  Open Video Studio
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="audio" className="mt-6">
              <div className="text-center py-8">
                <Music className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-bold mb-2">Audio Studio</h3>
                <p className="text-gray-600 mb-4">Music creation and audio enhancement</p>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-2 border-black font-bold">
                  Open Audio Studio
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
