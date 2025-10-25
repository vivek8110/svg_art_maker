import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, X } from "lucide-react"
import Image from "next/image"
import { toast } from "@/hooks/use-toast"

interface ReferenceImageUploadProps {
  referenceImage: File | null
  referenceImagePreview: string | null
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onRemoveImage: () => void
}

export default function ReferenceImageUpload({
  referenceImage,
  referenceImagePreview,
  onImageUpload,
  onRemoveImage,
}: ReferenceImageUploadProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      // const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
      // if (!allowedTypes.includes(file.type)) {
      //   toast({
      //     title: "Invalid file type",
      //     description: "Please upload a JPEG, PNG, or WebP image",
      //     variant: "destructive",
      //   })
      //   return
      // }

      // Validate file size (max 10MB)
      const maxSize = 10 * 1024 * 1024 // 10MB in bytes
      if (file.size > maxSize) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 10MB",
          variant: "destructive",
        })
        return
      }

      console.log("📎 File selected:", file.name, file.type, `${(file.size / 1024 / 1024).toFixed(2)}MB`)
      onImageUpload(event)
    }
  }

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Reference Image</Label>
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
        {referenceImagePreview ? (
          <div className="relative">
            <Image
              src={referenceImagePreview || "/placeholder.svg"}
              alt="Reference"
              width={200}
              height={200}
              className="mx-auto rounded-lg object-cover"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2"
              onClick={onRemoveImage}
            >
              <X className="h-4 w-4" />
            </Button>
            {referenceImage && (
              <p className="mt-2 text-xs text-gray-500">
                {referenceImage.name} ({(referenceImage.size / 1024 / 1024).toFixed(2)}MB)
              </p>
            )}
          </div>
        ) : (
          <div>
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Upload reference image
            </p>
            <p className="text-xs text-gray-500 mb-4">
              JPEG, PNG, or WebP • Max 10MB
            </p>
            <Input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
              id="reference-upload"
            />
            <Label
              htmlFor="reference-upload"
              className="cursor-pointer inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Choose Image
            </Label>
          </div>
        )}
      </div>
    </div>
  )
} 