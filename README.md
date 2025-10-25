# AI Image Generator - SVG Art Maker

A modern, responsive web application for generating AI-powered SVG artwork using Replicate's API. Create stunning images with customizable styles, themes, and reference images.

![AI Image Generator](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

- **AI-Powered Image Generation**: Generate high-quality SVG artwork using Replicate's advanced AI models
- **Multiple Art Styles**: Choose from various artistic styles including:
  - Engraving
  - Line Art
  - Line Circuit
  - Linocut
  - Any Style (AI-chosen)
- **Customizable Themes**: Select color themes to match your aesthetic preferences
- **Reference Image Support**: Upload reference images to guide the AI generation process
- **Batch Generation**: Generate multiple images at once (1-4 images per request)
- **Responsive Design**: Modern, mobile-friendly interface with collapsible sidebar
- **Real-time Preview**: Live preview of generated images with loading states
- **Download & Share**: Easy download and sharing functionality for generated images
- **Professional UI**: Built with shadcn/ui components for a polished user experience

## 🚀 Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **AI Integration**: Replicate API with @ai-sdk/replicate
- **Form Handling**: React Hook Form with Zod validation
- **State Management**: React hooks
- **File Handling**: Native File API for reference images

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ai-image-generator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up your Replicate API key**:
   - Visit [Replicate](https://replicate.com/) and create an account
   - Generate an API key from your dashboard
   - The API key will be entered in the application interface

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## 🛠️ Usage

### Getting Started

1. **Enter your Replicate API Key**: In the sidebar, input your Replicate API key (starts with `r8_`)
2. **Write your prompt**: Describe the image you want to generate in the text area
3. **Select art style**: Choose from available styles (Engraving, Line Art, etc.)
4. **Choose color theme**: Select a color theme for your artwork
5. **Set image count**: Use the slider to choose how many images to generate (1-4)
6. **Optional - Upload reference image**: Add a reference image to guide the generation
7. **Generate**: Click the "Generate Images" button to create your artwork

### Example Prompts

- "A majestic mountain landscape with a flowing river"
- "Abstract geometric patterns with flowing lines"
- "A vintage-style portrait of a wise owl"
- "Modern cityscape with futuristic architecture"

### Tips for Better Results

- Be specific and descriptive in your prompts
- Experiment with different art styles to find your preferred aesthetic
- Use reference images to guide the AI toward your vision
- Try generating multiple images to get variations

## 🏗️ Project Structure

```
ai-image-generator/
├── app/                          # Next.js app directory
│   ├── api/
│   │   └── generate-images/      # API route for image generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page
├── components/                   # React components
│   ├── ui/                      # shadcn/ui components
│   ├── ColorThemeSelector.tsx   # Color theme selection
│   ├── GeneratedImagesGrid.tsx  # Display generated images
│   ├── ImageStyleSelector.tsx   # Art style selection
│   ├── InputForm.tsx           # Main form component
│   ├── ReferenceImageUpload.tsx # Reference image handler
│   └── Sidebar.tsx             # Collapsible sidebar
├── constant/
│   └── imageTheme.ts           # Available styles and themes
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
├── public/
│   └── generated-images/       # Stored generated images
└── styles/                     # Additional stylesheets
```

## 🎨 Customization

### Adding New Art Styles

Edit `constant/imageTheme.ts` to add new art styles:

```typescript
export const imageStyles = [
  // ... existing styles
  {
    id: "your_style_id",
    name: "Your Style Name",
    description: "Description of your style",
    preview: "preview-image-url",
  },
]
```

### Modifying Color Themes

Color themes can be customized in the `ColorThemeSelector` component and related constants.

## 🔧 API Configuration

The application uses the Replicate API for image generation. Key configuration details:

- **API Endpoint**: `/api/generate-images`
- **Method**: POST
- **Format**: FormData
- **Required Fields**: prompt, theme, style, count, apiKey
- **Optional Fields**: referenceImage

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones
- Different screen orientations

## 🔒 Security

- API keys are handled client-side and not stored on the server
- Form validation prevents malicious inputs
- File uploads are validated for type and size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Replicate](https://replicate.com/) for providing the AI image generation API
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

## 📞 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Provide steps to reproduce any bugs
4. Include your environment details (OS, browser, Node.js version)

---

**Happy creating! 🎨✨** 