"use client"

import type React from "react"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"
import GeneratedImagesGrid from "@/components/GeneratedImagesGrid"

interface GeneratedImage {
  id: string
  url: string
  prompt: string
  style: string
  theme: string
}

export default function Home() {
  const [prompt, setPrompt] = useState("")
  const [selectedTheme, setSelectedTheme] = useState("")
  const [selectedStyle, setSelectedStyle] = useState("")
  const [imageCount, setImageCount] = useState([2])
  const [apiKey, setApiKey] = useState("")
  const [referenceImage, setReferenceImage] = useState<File | null>(null)
  const [referenceImagePreview, setReferenceImagePreview] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([])
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const handleReferenceImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setReferenceImage(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setReferenceImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeReferenceImage = () => {
    setReferenceImage(null)
    setReferenceImagePreview(null)
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a prompt",
        variant: "destructive",
      })
      return
    }

    if (!selectedTheme || !selectedStyle || !apiKey.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)

    try {
      const formData = new FormData()
      formData.append("prompt", prompt)
      formData.append("theme", selectedTheme)
      formData.append("style", selectedStyle)
      formData.append("count", imageCount[0].toString())
      formData.append("apiKey", apiKey)

      if (referenceImage) {
        formData.append("referenceImage", referenceImage)
      }
        console.log("🚀 ~ handleGenerate ~ formData:", formData)

      const response = await fetch("/api/generate-images", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to generate images")
      }

      const data = await response.json()
      setGeneratedImages(data.images)

      toast({
        title: "Success!",
        description: `Generated ${data.images.length} image(s) successfully`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate images. Please check your API key and try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async (imageUrl: string, index: number) => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `ai-generated-image-${index + 1}.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      toast({
        title: "Downloaded!",
        description: "Image saved to your device",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to download image",
        variant: "destructive",
      })
    }
  }

  const handleShare = async (imageUrl: string) => {
    try {
      await navigator.clipboard.writeText(imageUrl)
      toast({
        title: "Link copied!",
        description: "Image link copied to clipboard",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy link",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-purple-950 dark:to-violet-950">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 dark:bg-purple-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 dark:bg-pink-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-blue-300 dark:bg-blue-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Sidebar */}
      <Sidebar
        prompt={prompt}
        setPrompt={setPrompt}
        selectedTheme={selectedTheme}
        setSelectedTheme={setSelectedTheme}
        selectedStyle={selectedStyle}
        setSelectedStyle={setSelectedStyle}
        imageCount={imageCount}
        setImageCount={setImageCount}
        apiKey={apiKey}
        setApiKey={setApiKey}
        referenceImage={referenceImage}
        referenceImagePreview={referenceImagePreview}
        handleReferenceImageUpload={handleReferenceImageUpload}
        removeReferenceImage={removeReferenceImage}
        isGenerating={isGenerating}
        handleGenerate={handleGenerate}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'ml-16' : 'ml-96'}`}>
        <div className="relative z-10 container mx-auto px-4 py-8">
          {/* Header */}
          <Header />

          {/* Generated Images */}
          <div className="max-w-4xl mx-auto">
            <GeneratedImagesGrid
              generatedImages={generatedImages}
              onDownload={handleDownload}
              onShare={handleShare}
              isGenerating={isGenerating}
              imageCount={imageCount[0]}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
