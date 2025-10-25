import { Label } from "@/components/ui/label"
import { imageStyles } from "@/constant/imageTheme"
import Image from "next/image"

interface ImageStyle {
  id: string
  name: string
  description: string
  preview: string
}

interface ImageStyleSelectorProps {
  selectedStyle: string
  onStyleSelect: (styleId: string) => void
}

export default function ImageStyleSelector({ selectedStyle, onStyleSelect }: ImageStyleSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Style *</Label>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {imageStyles.map((style: ImageStyle) => (
          <div
            key={style.id}
            className={`p-2 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
              selectedStyle === style.id
                ? "border-purple-500 bg-purple-50 dark:bg-purple-900/30"
                : "border-gray-200 dark:border-gray-700 hover:border-purple-300 bg-white dark:bg-gray-800"
            }`}
            onClick={() => onStyleSelect(style.id)}
          >
            <div className="relative mb-2">
              <Image
                src={style.preview || "/placeholder.svg"}
                alt={style.name}
                width={80}
                height={80}
                className="w-full aspect-square object-cover rounded-md"
              />
            </div>
            <h3 className="font-medium text-xs text-center truncate">{style.name}</h3>
          </div>
        ))}
      </div>
    </div>
  )
} 