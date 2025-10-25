import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Share2 } from "lucide-react"
import Image from "next/image"

interface GeneratedImage {
  id: string
  url: string
  prompt: string
  style: string
  theme: string
}

interface GeneratedImageCardProps {
  image: GeneratedImage
  index: number
  onDownload: (imageUrl: string, index: number) => void
  onShare: (imageUrl: string) => void
}

export default function GeneratedImageCard({ image, index, onDownload, onShare }: GeneratedImageCardProps) {
  console.log("🚀 ~ GeneratedImageCard ~ image:", image)
  return (
    <div className="group relative">
      <div className="relative w-[400px] h-[400px] rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-lg">
        <Image
          src={image.url || "/placeholder.svg"}
          alt={`Generated image ${index + 1}`}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-2">
          <Badge
            variant="secondary"
            className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
          >
            {image.style}
          </Badge>
          <Badge
            variant="outline"
            className="border-purple-200 text-purple-700 dark:border-purple-700 dark:text-purple-300"
          >
            {image.theme}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDownload(image.url, index)}
            className="hover:bg-purple-50 hover:border-purple-300 dark:hover:bg-purple-900/30"
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          {/* <Button
            size="sm"
            variant="outline"
            onClick={() => onShare(image.url)}
            className="hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-900/30"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button> */}
        </div>
      </div>
    </div>
  )
} 