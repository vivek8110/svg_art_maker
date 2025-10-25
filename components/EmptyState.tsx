import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

export default function EmptyState() {
  return (
    <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-2 border-dashed border-gray-300 dark:border-gray-600 relative h-[70vh] overflow-hidden flex flex-col items-center justify-center">
      <CardContent className="flex flex-col items-center justify-center py-16 relative">
        {/* Main central sparkles */}
        <div className="relative mb-6 z-10">
          <Sparkles className="h-16 w-16 text-purple-400 dark:text-purple-300 opacity-30" />
          <div className="absolute inset-0 h-16 w-16 text-purple-500 dark:text-purple-400 animate-pulse opacity-40">
            <Sparkles className="h-16 w-16 opacity-40" />
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200 z-10 relative">Ready to Create</h3>
        <p className="text-muted-foreground text-center max-w-md leading-relaxed z-10 relative">
          Fill out the form and generate your first image
        </p>
      </CardContent>
    </Card>
  )
} 