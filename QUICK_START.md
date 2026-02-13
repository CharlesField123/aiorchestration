# Quick Start Guide

## Installation (5 minutes)

### 1. Install Dependencies

```bash
# Install required packages
npm install openai @google/genai playwright dotenv

# Install development dependencies
npm install --save-dev @types/node typescript

# Install Playwright browser
npx playwright install chromium
```

### 2. Set Up API Keys

Create `.env` file:

```bash
OPENAI_API_KEY=sk-your-key-here
GEMINI_API_KEY=your-key-here
```

Get your keys:
- OpenAI: https://platform.openai.com/api-keys
- Gemini: https://aistudio.google.com/app/apikey

### 3. Add Commands to Your Project

```bash
# Copy command files to your project
cp WebSearchCommand.ts src/commands/
cp ImageGenerateCommand.ts src/commands/
cp DesignFeedbackCommand.ts src/commands/
```

### 4. Update package.json

Add or verify these dependencies in your `package.json`:

```json
{
  "dependencies": {
    "openai": "^4.73.0",
    "@google/genai": "^1.40.0",
    "playwright": "^1.49.0",
    "dotenv": "^16.4.7"
  },
  "devDependencies": {
    "@types/node": "^22.10.2",
    "typescript": "^5.7.2"
  }
}
```

## Command Reference

### 1. Web Search Command

**Purpose:** Search the web and generate research reports with citations

**Basic Usage:**
```bash
npm run dev -- web-search "your search query"
```

**Examples:**
```bash
# Basic search
npm run dev -- web-search "latest AI developments 2024"

# Custom output filename
npm run dev -- web-search "TypeScript best practices" --output typescript-guide.md

# Complex query
npm run dev -- web-search "comparison of React vs Vue for enterprise apps"
```

**Output:**
- Saved to: `references/YYYY-MM-DD-query.md`
- Includes: Citations, sources, key findings, statistics
- Format: Well-organized markdown

**Options:**
- `--output <filename>` - Custom output filename

---

### 2. Image Generation Command

**Purpose:** Generate high-quality images using DALL-E 3

**Basic Usage:**
```bash
npm run dev -- image-generate "your image prompt"
```

**Examples:**
```bash
# Basic generation (1024x1024, standard quality)
npm run dev -- image-generate "a serene mountain landscape at sunset"

# HD quality
npm run dev -- image-generate "cyberpunk city street at night" --quality hd

# Portrait orientation (1024x1792)
npm run dev -- image-generate "elegant portrait of a robot" --size 1024x1792 --quality hd

# Landscape orientation (1792x1024)
npm run dev -- image-generate "panoramic ocean view" --size 1792x1024

# Detailed prompt
npm run dev -- image-generate "a cozy coffee shop interior with warm lighting, plants, and vintage furniture"
```

**Output:**
- Image saved to: `images/TIMESTAMP-prompt.png`
- Metadata saved to: `images/TIMESTAMP-prompt-metadata.json`

**Options:**
- `--size <dimensions>` - Image size (1024x1024, 1024x1792, 1792x1024)
- `--quality <level>` - Quality level (standard, hd)

**Pricing:**
- Standard 1024x1024: $0.04
- HD 1024x1024: $0.08
- Standard 1024x1792/1792x1024: $0.08
- HD 1024x1792/1792x1024: $0.12

---

### 3. Design Feedback Command

**Purpose:** Screenshot websites and get AI-powered design critiques

**Basic Usage:**
```bash
npm run dev -- design-feedback "https://website-url.com"
```

**Examples:**
```bash
# Basic screenshot
npm run dev -- design-feedback "https://stripe.com"

# Full page screenshot
npm run dev -- design-feedback "https://github.com" --fullpage

# Custom viewport
npm run dev -- design-feedback "https://example.com" --viewport 1280x720

# Mobile viewport
npm run dev -- design-feedback "https://example.com" --viewport 375x667

# Desktop with full page
npm run dev -- design-feedback "https://tailwindcss.com" --viewport 1920x1080 --fullpage
```

**Output:**
- Screenshot: `screenshots/TIMESTAMP-url.png`
- Feedback: `references/design_feedback/TIMESTAMP-url-feedback.md`

**Feedback Includes:**
- Visual hierarchy analysis
- Typography review
- Color scheme evaluation
- UX assessment
- Specific actionable recommendations

**Options:**
- `--viewport <WIDTHxHEIGHT>` - Browser viewport size (default: 1920x1080)
- `--fullpage` - Capture entire scrollable page

---

## Workflow Examples

### Research and Visualize Workflow

```bash
# 1. Research a topic
npm run dev -- web-search "brutalist web design principles"

# 2. Generate complementary image
npm run dev -- image-generate "brutalist architecture inspired website mockup" --quality hd

# 3. Analyze existing examples
npm run dev -- design-feedback "https://brutalist-websites.com" --fullpage
```

### Design Review Workflow

```bash
# 1. Screenshot your website
npm run dev -- design-feedback "https://your-website.com" --fullpage

# 2. Screenshot competitor
npm run dev -- design-feedback "https://competitor.com" --fullpage

# 3. Research best practices
npm run dev -- web-search "modern web design trends 2024"
```

### Content Creation Workflow

```bash
# 1. Research topic
npm run dev -- web-search "sustainable architecture trends"

# 2. Generate hero image
npm run dev -- image-generate "modern sustainable building with green technology" --size 1792x1024 --quality hd

# 3. Generate supporting images
npm run dev -- image-generate "solar panels on eco-friendly home" --size 1024x1024
```

---

## Troubleshooting

### Command not found
```bash
# Make sure you're using the correct syntax:
npm run dev -- command-name "argument"
#           ^^ Don't forget the --
```

### API Key errors
```bash
# Check your .env file exists and contains:
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=AIza...

# Verify keys are valid at:
# OpenAI: https://platform.openai.com/api-keys
# Gemini: https://aistudio.google.com/app/apikey
```

### Playwright errors
```bash
# Reinstall Playwright browsers:
npx playwright install chromium

# Or install all browsers:
npx playwright install
```

### TypeScript compilation errors
```bash
# Rebuild the project:
npm run build

# Or if using ts-node:
npm install --save-dev ts-node
```

---

## Tips for Better Results

### Web Search
- Be specific in queries
- Include year for time-sensitive topics
- Use industry-specific terms
- Ask for comparisons, pros/cons, etc.

### Image Generation
- Use descriptive adjectives (vibrant, moody, minimalist)
- Specify style (photorealistic, watercolor, 3D render)
- Include lighting details (golden hour, dramatic shadows)
- Mention perspective (aerial view, close-up, wide angle)

### Design Feedback
- Test on publicly accessible URLs
- Use `--fullpage` for comprehensive reviews
- Try different viewport sizes to test responsiveness
- Compare multiple sites for best insights

---

## Advanced Usage

### Batch Processing

Create a script `batch-generate.sh`:

```bash
#!/bin/bash

# Generate multiple images
npm run dev -- image-generate "sunrise over mountains" --quality hd
npm run dev -- image-generate "sunset over ocean" --quality hd
npm run dev -- image-generate "northern lights display" --quality hd
```

### Combined Analysis

```bash
# Analyze multiple competitor sites
for url in "https://site1.com" "https://site2.com" "https://site3.com"; do
  npm run dev -- design-feedback "$url" --fullpage
done
```

---

## Need Help?

- Check the full IMPLEMENTATION_GUIDE.md
- Review the project_plan.md for architecture details
- OpenAI docs: https://platform.openai.com/docs
- Gemini docs: https://ai.google.dev/docs
- Playwright docs: https://playwright.dev
