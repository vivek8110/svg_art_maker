import { Button } from "@/components/ui/button"
import { Loader2, Sparkles } from "lucide-react"

interface GenerateButtonProps {
  isGenerating: boolean
  onGenerate: () => void
}

export default function GenerateButton({ isGenerating, onGenerate }: GenerateButtonProps) {
  return (
    <Button
      onClick={onGenerate}
      disabled={isGenerating}
      className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white font-semibold py-6 text-lg shadow-xl transform transition-all hover:scale-105"
      size="lg"
    >
      {isGenerating ? (
        <>
          <Loader2 className="mr-3 h-5 w-5 animate-spin" />
          Creating Magic...
        </>
      ) : (
        <>
          <Sparkles className="mr-3 h-5 w-5" />
          Generate Images
        </>
      )}
    </Button>
  )
} 