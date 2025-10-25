import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface ImageCountSliderProps {
  imageCount: number[]
  onImageCountChange: (count: number[]) => void
}

export default function ImageCountSlider({ imageCount, onImageCountChange }: ImageCountSliderProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Count: {imageCount[0]}</Label>
      <div className="px-2">
        <Slider
          value={imageCount}
          onValueChange={onImageCountChange}
          max={4}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
        </div>
      </div>
    </div>
  )
} 