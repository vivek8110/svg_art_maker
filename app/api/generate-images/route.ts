import { type NextRequest, NextResponse } from "next/server"
import { createReplicate } from "@ai-sdk/replicate"
import { experimental_generateImage as generateImage } from "ai"
import fs from "fs"
import path from "path"

// Fixed system prompt to train the model for better outputs
const SYSTEM_PROMPT = `You are an expert AI image generator. Create high-quality, professional images that exactly match the user's description. Follow these guidelines:
- Pay close attention to every detail mentioned in the prompt
- Ensure proper composition, lighting, and visual appeal
- Create images that are aesthetically pleasing and professionally rendered
- Maintain consistency with the specified art style and color theme
- Focus on clarity, detail, and artistic quality
- If the prompt is vague, interpret it in the most visually appealing way possible
`

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    // Debug: Log all form data entries
    console.log("🔍 Form Data Debug:")
    for (const [key, value] of formData.entries()) {
      console.log(`${key}:`, value)
    }
    
    const prompt = formData.get("prompt") as string
    const theme = formData.get("theme") as string
    const style = formData.get("style") as string
    const count = Number.parseInt(formData.get("count") as string)
    const apiKeyRaw = formData.get("apiKey") as string
    
    console.log("🚀 ~ POST ~ apiKeyRaw:", apiKeyRaw)
    
    // Validate API key format
    if (!apiKeyRaw || apiKeyRaw.includes("console.log") || apiKeyRaw.length < 10) {
      console.log("❌ Invalid API key detected:", apiKeyRaw)
      return NextResponse.json({ 
        error: "Invalid API key detected. Please clear the API key field and enter a valid Replicate API key starting with 'r8_'." 
      }, { status: 400 })
    }
    
    // Extract just the token part from "REPLICATE_API_KEY=token" format
    const apiKey = apiKeyRaw?.includes('=') ? apiKeyRaw.split('=')[1] : apiKeyRaw
    console.log("🚀 ~ POST ~ apiKey:11111111111", apiKey)
    
    const referenceImage = formData.get("referenceImage") as File | null

    if (!prompt || !theme || !style || !apiKey) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Process reference image if provided
    let referenceImageInfo = null
    if (referenceImage) {
      try {
        console.log("🖼️ Processing reference image:", referenceImage.name, referenceImage.type, referenceImage.size)
        
        // // Validate file type
        // const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        // if (!allowedTypes.includes(referenceImage.type)) {
        //   return NextResponse.json({ error: "Invalid file type. Please upload a JPEG, PNG, or WebP image." }, { status: 400 })
        // }
        
        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024 // 10MB in bytes
        if (referenceImage.size > maxSize) {
          return NextResponse.json({ error: "File too large. Please upload an image smaller than 10MB." }, { status: 400 })
        }
        
        // Convert file to buffer for potential future use
        const arrayBuffer = await referenceImage.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)
        
        referenceImageInfo = {
          name: referenceImage.name,
          type: referenceImage.type,
          size: referenceImage.size,
          buffer: buffer
        }
        
        console.log("✅ Reference image processed successfully")
      } catch (error) {
        console.error("❌ Error processing reference image:", error)
        return NextResponse.json({ error: "Failed to process reference image" }, { status: 400 })
      }
    }

    // Set API key temporarily for this request
    const originalApiKey = process.env.REPLICATE_API_KEY
    process.env.REPLICATE_API_KEY = apiKey

    // Create replicate provider (will use the environment variable)
    const replicate = createReplicate({
      apiToken: apiKey,
    })

    // Build the enhanced prompt with system prompt, theme, and style
    // Clean the prompt to remove any problematic characters
    const cleanPrompt = prompt.replace(/[^\x00-\x7F]/g, "").trim()
    
    let enhancedPrompt = `${SYSTEM_PROMPT}

User Request: ${cleanPrompt}`

    // Add theme and style context
    const themeContext = theme === "monochrome" ? "black and white, monochrome" : "vibrant colors, full color palette"
    enhancedPrompt += `, ${style} art style, ${themeContext}, high quality, detailed, masterpiece`

    // Add reference image context if provided
    if (referenceImageInfo) {
      enhancedPrompt += `, inspired by reference image style and composition, maintaining similar visual elements and design principles`
    }

    console.log("🚀 Enhanced Prompt:", enhancedPrompt)

    // Create images directory if it doesn't exist
    const imagesDir = path.join(process.cwd(), 'public', 'generated-images')
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true })
    }

    const images = []
    
    // Generate multiple images
    for (let i = 0; i < count; i++) {
      try {
        const { image } = await generateImage({
          model: replicate.image('recraft-ai/recraft-v3-svg'),
          prompt: prompt,
          size: '1024x1024',
          providerOptions: {
            replicate: {
              style: style,
            },
          },
        })
        
        console.log("🚀 ~ POST ~ Full image object:", image)
        console.log("🚀 ~ POST ~ Image type:", typeof image)
        console.log("🚀 ~ POST ~ Image keys:", Object.keys(image))

        // Generate unique filename
        const timestamp = Date.now()
        const filename = `generated-image-${timestamp}-${i + 1}`
        const filePath = path.join(imagesDir, filename)
        
        // Handle different image formats
        let buffer: Buffer
        let imageUrl: string
        const uint8Array = image.uint8Array;
        
        // Convert uint8Array to Buffer
        buffer = Buffer.from(uint8Array)
        
        // Convert SVG buffer to base64 data URL
        const base64Data = buffer.toString('base64')
        imageUrl = `data:image/svg+xml;base64,${base64Data}`
        
        images.push({
          id: `img-${timestamp}-${i}`,
          url: imageUrl,
          prompt: prompt, // Store original user prompt, not enhanced
          style,
          theme,
          filePath: filePath, // Store file path for reference
          hasReferenceImage: !!referenceImageInfo
        })

        console.log(`Image ${i + 1} generated successfully`)
      } catch (error) {
        console.error(`Error generating image ${i + 1}:`, error)
        // Continue with other images even if one fails
      }
    }

    // Restore original API key
    if (originalApiKey) {
      process.env.REPLICATE_API_KEY = originalApiKey
    } else {
      delete process.env.REPLICATE_API_KEY
    }

    if (images.length === 0) {
      return NextResponse.json({ error: "Failed to generate any images" }, { status: 500 })
    }

    return NextResponse.json({ 
      images,
      message: `Successfully generated ${images.length} image(s)${referenceImageInfo ? ' with reference image' : ''}`,
      referenceImageProcessed: !!referenceImageInfo
    })
  } catch (error) {
    console.error("Error in generate-images API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
