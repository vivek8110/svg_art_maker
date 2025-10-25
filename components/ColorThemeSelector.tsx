import { Label } from "@/components/ui/label"

interface ColorThemeSelectorProps {
  selectedTheme: string
  onThemeSelect: (theme: string) => void
}

export default function ColorThemeSelector({ selectedTheme, onThemeSelect }: ColorThemeSelectorProps) {
  const themes = [
    { id: "color", name: "Color"},
    { id: "monochrome", name: "Monochrome"}
  ]

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Theme *</Label>
      <div className="flex gap-3">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onThemeSelect(theme.id)}
            className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all hover:scale-105 ${
              selectedTheme === theme.id
                ? "border-purple-500 bg-purple-500 text-white"
                : "border-gray-200 dark:border-gray-700 hover:border-purple-300 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            <div className="text-center">
              <div className="font-medium text-sm">{theme.name}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
} 