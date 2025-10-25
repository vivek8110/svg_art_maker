"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export default function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="relative">
          <Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          <div className="absolute inset-0 h-8 w-8 text-purple-600 dark:text-purple-400 animate-ping opacity-20">
            <Sparkles className="h-8 w-8" />
          </div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            SVG art maker
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="ml-4"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  )
} 