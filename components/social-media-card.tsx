"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal, Play, Pause } from "lucide-react"

interface SocialMediaCardProps {
  platform: "instagram" | "twitter" | "linkedin" | "tiktok"
  content: {
    text: string
    image?: string
    video?: string
    author: {
      name: string
      username: string
      avatar: string
    }
    stats: {
      likes: number
      comments: number
      shares: number
    }
    timestamp: string
  }
}

export default function SocialMediaCard({ platform, content }: SocialMediaCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const platformColors = {
    instagram: "from-purple-500 to-pink-500",
    twitter: "from-blue-400 to-blue-600",
    linkedin: "from-blue-600 to-blue-800",
    tiktok: "from-black to-gray-800",
  }

  const platformIcons = {
    instagram: "📷",
    twitter: "🐦",
    linkedin: "💼",
    tiktok: "🎵",
  }

  return (
    <Card className="border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden bg-white">
      {/* Header */}
      <CardHeader className="p-4 border-b-2 border-black">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="border-2 border-black">
              <AvatarImage src={content.author.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white font-bold">
                {content.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-sm">{content.author.name}</h3>
              <p className="text-xs text-gray-600">@{content.author.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              className={`bg-gradient-to-r ${platformColors[platform]} text-white border-2 border-black font-bold`}
            >
              {platformIcons[platform]} {platform.toUpperCase()}
            </Badge>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent className="p-0">
        {/* Text Content */}
        {content.text && (
          <div className="p-4">
            <p className="text-sm leading-relaxed">{content.text}</p>
          </div>
        )}

        {/* Media Content */}
        {content.image && (
          <div className="relative">
            <img src={content.image || "/placeholder.svg"} alt="Post content" className="w-full h-64 object-cover" />
          </div>
        )}

        {content.video && (
          <div className="relative bg-black">
            <video
              src={content.video}
              className="w-full h-64 object-cover"
              poster="/placeholder.svg?height=256&width=400&text=Video+Thumbnail"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute inset-0 m-auto h-16 w-16 bg-black/50 hover:bg-black/70 text-white rounded-full"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
            </Button>
          </div>
        )}

        {/* Actions */}
        <div className="p-4 border-t-2 border-black bg-gray-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className={`gap-2 ${isLiked ? "text-red-500" : "text-gray-600"} hover:text-red-500`}
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                {content.stats.likes + (isLiked ? 1 : 0)}
              </Button>
              <Button variant="ghost" size="sm" className="gap-2 text-gray-600 hover:text-blue-500">
                <MessageCircle className="h-4 w-4" />
                {content.stats.comments}
              </Button>
              <Button variant="ghost" size="sm" className="gap-2 text-gray-600 hover:text-green-500">
                <Share className="h-4 w-4" />
                {content.stats.shares}
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className={`h-8 w-8 ${isBookmarked ? "text-yellow-500" : "text-gray-600"} hover:text-yellow-500`}
              onClick={() => setIsBookmarked(!isBookmarked)}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
            </Button>
          </div>
          <p className="text-xs text-gray-500">{content.timestamp}</p>
        </div>
      </CardContent>
    </Card>
  )
}
