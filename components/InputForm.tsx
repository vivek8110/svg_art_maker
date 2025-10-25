import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Key, ExternalLink } from "lucide-react"
import ColorThemeSelector from "./ColorThemeSelector"
import ImageStyleSelector from "./ImageStyleSelector"
import ReferenceImageUpload from "./ReferenceImageUpload"
import ImageCountSlider from "./ImageCountSlider"
import GenerateButton from "./GenerateButton"
import type React from "react"

interface InputFormProps {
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
}

export default function InputForm({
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
}: InputFormProps) {
  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardHeader className="px-0 pb-4">
        <CardTitle className="text-xl">Create</CardTitle>
        <CardDescription>Generate AI images</CardDescription>
      </CardHeader>
      <CardContent className="px-0 space-y-6">
        {/* Prompt Input */}
        <div className="space-y-3">
          <Label htmlFor="prompt" className="text-sm font-medium">
            Prompt *
          </Label>
          <Textarea
            id="prompt"
            placeholder="Describe your image..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px] text-sm border-2 focus:border-purple-500 transition-colors"
          />
        </div>

        {/* Reference Image Upload */}
        <ReferenceImageUpload
          referenceImage={referenceImage}
          referenceImagePreview={referenceImagePreview}
          onImageUpload={handleReferenceImageUpload}
          onRemoveImage={removeReferenceImage}
        />

        {/* Color Theme Selection */}
        <ColorThemeSelector
          selectedTheme={selectedTheme}
          onThemeSelect={setSelectedTheme}
        />

        {/* Style Selection */}
        <ImageStyleSelector
          selectedStyle={selectedStyle}
          onStyleSelect={setSelectedStyle}
        />

        {/* Number of Images Slider */}
        <ImageCountSlider
          imageCount={imageCount}
          onImageCountChange={setImageCount}
        />

        {/* API Key */}
        <div className="space-y-3">
          <Label htmlFor="apiKey" className="text-sm font-medium flex items-center gap-2">
            <Key className="h-4 w-4" />
            API Key *
          </Label>
          <Input
            id="apiKey"
            type="password"
            placeholder="Enter your Replicate API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="border-2 focus:border-purple-500 transition-colors"
          />
          <p className="text-sm text-muted-foreground">
            Get your API key at{" "}
            <a
              href="https://replicate.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-700 underline inline-flex items-center gap-1"
            >
              https://replicate.com/
              <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </div>

        {/* Generate Button */}
        <GenerateButton
          isGenerating={isGenerating}
          onGenerate={handleGenerate}
        />
      </CardContent>
    </Card>
  )
} 