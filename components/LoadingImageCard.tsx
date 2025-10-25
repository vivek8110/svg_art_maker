// No imports needed for Lottie iframe

interface LoadingImageCardProps {
  index: number
}

export default function LoadingImageCard({ index }: LoadingImageCardProps) {
  return (
    <div className="group relative">
      <div className="relative w-[400px] h-[400px] rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 dark:from-purple-900/30 dark:via-pink-900/20 dark:to-blue-900/30 shadow-lg border-2 border-dashed border-purple-300 dark:border-purple-600">
        {/* Lottie animation iframe */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-32 h-32 mb-4">
            <iframe 
              src="https://lottie.host/embed/70a6b696-1f61-4e0e-aed4-634328b320e6/Ty9hQOYGdY.lottie"
              className="w-full h-full border-0"
              title="Loading animation"
            ></iframe>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-purple-700 dark:text-purple-300 mb-2">
              Generating Image {index + 1}
            </h3>
            <p className="text-sm text-purple-600 dark:text-purple-400 opacity-80">
              Please wait...
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 