# CLI Toolkit Implementation Plan

## Overview
We're building three CLI commands for the agentic orchestration toolkit:

### 1. Web Search Command (`web-search`)
- Uses OpenAI Responses API with built-in web_search tool
- Conducts online research and saves results to `references/` folder
- Returns up-to-date information with citations

### 2. Image Generation Command (`image-generate`)
- Uses OpenAI DALL-E 3 API to generate images
- Saves images to `images/` folder
- Supports different sizes and quality settings

### 3. Screenshot & Design Feedback Command (`design-feedback`)
- Uses Playwright to take website screenshots
- Sends screenshots to Google Gemini API for design analysis
- Saves screenshots and feedback to organized folders

## Technical Stack
- **Runtime**: Node.js with TypeScript
- **Web Search**: OpenAI Responses API (gpt-4o) with web_search tool
- **Image Generation**: OpenAI Images API (DALL-E 3)
- **Screenshots**: Playwright
- **Design Analysis**: Google Gemini API (@google/genai)
- **Environment**: dotenv for API keys

## File Structure
```
src/
  commands/
    WebSearchCommand.ts       (NEW)
    ImageGenerateCommand.ts   (NEW)
    DesignFeedbackCommand.ts  (NEW)
  index.ts                    (UPDATE - register new commands)
references/                   (web search outputs)
  design_feedback/            (design feedback outputs)
images/                       (generated images)
screenshots/                  (website screenshots)
.env                          (API keys)
```

## Implementation Steps

### Step 1: Install Dependencies
```bash
npm install openai @google/genai playwright dotenv
npm install --save-dev @types/node
npx playwright install chromium
```

### Step 2: Update .env
Add required API keys:
```
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key
```

### Step 3: Create WebSearchCommand
- Use OpenAI Responses API with web_search tool
- Save results as markdown files in `references/`
- Include citations and sources

### Step 4: Create ImageGenerateCommand
- Use OpenAI Images API (DALL-E 3)
- Support size parameters (1024x1024, 1024x1792, 1792x1024)
- Save to `images/` with descriptive filenames

### Step 5: Create DesignFeedbackCommand
- Use Playwright to screenshot website
- Convert screenshot to base64
- Send to Gemini with design analysis prompt
- Save screenshot and feedback

### Step 6: Register Commands
Update `src/index.ts` to include all three commands

### Step 7: Test Each Command
```bash
npm run dev -- web-search "latest AI trends 2024"
npm run dev -- image-generate "futuristic city at sunset" --size 1024x1024
npm run dev -- design-feedback "https://example.com"
```

## Command Specifications

### web-search
```
Usage: npm run dev -- web-search "<query>" [--output <filename>]

Options:
  --output    Custom output filename (default: auto-generated)

Example:
  npm run dev -- web-search "OpenAI latest developments"
```

### image-generate  
```
Usage: npm run dev -- image-generate "<prompt>" [--size <size>] [--quality <quality>]

Options:
  --size      Image size: 1024x1024, 1024x1792, 1792x1024 (default: 1024x1024)
  --quality   Image quality: standard, hd (default: standard)

Example:
  npm run dev -- image-generate "A lighthouse in a storm" --size 1024x1024 --quality hd
```

### design-feedback
```
Usage: npm run dev -- design-feedback "<url>" [--viewport <width>x<height>] [--fullpage]

Options:
  --viewport  Browser viewport size (default: 1920x1080)
  --fullpage  Capture full page screenshot (default: false)

Example:
  npm run dev -- design-feedback "https://example.com" --fullpage
```

## Error Handling
- Check for API keys in .env before running
- Validate user inputs (URL format, size options)
- Handle API errors gracefully with user-friendly messages
- Create output directories if they don't exist

## Success Criteria
✅ Each command runs without errors
✅ Outputs are saved to correct directories
✅ Console shows clear progress and success messages
✅ Error messages are helpful and actionable
✅ Documentation is clear and comprehensive
