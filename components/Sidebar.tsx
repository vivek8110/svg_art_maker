"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import InputForm from "./InputForm"
import type React from "react"

interface SidebarProps {
  prompt: string
  setPrompt: (prompt: string) => void
  selectedTheme: string
  setSelectedTheme: (theme: string) => void
  selectedStyle: string
  setSelectedStyle: (style: string) => void
  imageCount: number[]
  setImageCount: (count: number[]) => void
  apiKey: string
  setApiKey: (key: string) => void
  referenceImage: File | null
  referenceImagePreview: string | null
  handleReferenceImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  removeReferenceImage: () => void
  isGenerating: boolean
  handleGenerate: () => void
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
}

export default function Sidebar({
  prompt,
  setPrompt,
  selectedTheme,
  setSelectedTheme,
  selectedStyle,
  setSelectedStyle,
  imageCount,
  setImageCount,
  apiKey,
  setApiKey,
  referenceImage,
  referenceImagePreview,
  handleReferenceImageUpload,
  removeReferenceImage,
  isGenerating,
  handleGenerate,
  isCollapsed,
  setIsCollapsed,
}: SidebarProps) {
  return (
    <div className={cn(
      "fixed left-0 top-0 z-50 h-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-r border-gray-200 dark:border-gray-800 shadow-xl transition-all duration-300",
      isCollapsed ? "w-16" : "w-96"
    )}>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
              <Settings className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold">SVG art maker</h2>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="shrink-0"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Sidebar Content */}
      <div className="h-full overflow-y-auto pb-20">
        {!isCollapsed && (
          <div className="p-4">
            <InputForm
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
            />
          </div>
        )}
      </div>
    </div>
  )
} 