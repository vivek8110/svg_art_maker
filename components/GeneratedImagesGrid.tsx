import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import GeneratedImageCard from "./GeneratedImageCard"
import EmptyState from "./EmptyState"
import LoadingImageCard from "./LoadingImageCard"

interface GeneratedImage {
  id: string
  url: string
  prompt: string
  style: string
  theme: string
}

interface GeneratedImagesGridProps {
  generatedImages: GeneratedImage[]
  onDownload: (imageUrl: string, index: number) => void
  onShare: (imageUrl: string) => void
  isGenerating: boolean
  imageCount: number
}

export default function GeneratedImagesGrid({ 
  generatedImages, 
  onDownload, 
  onShare, 
  isGenerating, 
  imageCount 
}: GeneratedImagesGridProps) {
  
  // Show loading state when generating
  if (isGenerating) {
    return (
      <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-0 shadow-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="relative">
              <Sparkles className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              <div className="absolute inset-0 h-6 w-6 text-purple-600 dark:text-purple-400 animate-pulse opacity-30">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>
            Generating
          </CardTitle>
          <CardDescription className="text-sm">
            Creating {imageCount} image{imageCount > 1 ? 's' : ''}...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className={
            imageCount === 1 
              ? "flex justify-center" 
              : "grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center"
          }>
            {Array.from({ length: imageCount }, (_, index) => (
              <LoadingImageCard key={index} index={index} />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  // Show empty state when no images
  if (generatedImages.length === 0) {
    return <EmptyState />
  }

  // Show generated images
  return (
    <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-0 shadow-2xl">
      <CardHeader className="pb-6">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="relative">
            <Sparkles className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            <div className="absolute inset-0 h-6 w-6 text-purple-600 dark:text-purple-400 animate-pulse opacity-30">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>
          Generated Images
        </CardTitle>
        <CardDescription className="text-sm">
          {generatedImages.length} image{generatedImages.length > 1 ? 's' : ''} ready
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className={
          generatedImages.length === 1
            ? "flex justify-center"
            : "grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center"
        }>
          {generatedImages.map((image, index) => (
            <GeneratedImageCard
              key={image.id}
              image={image}
              index={index}
              onDownload={onDownload}
              onShare={onShare}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
} 