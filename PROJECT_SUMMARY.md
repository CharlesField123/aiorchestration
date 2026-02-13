# CLI AI Toolkit - Complete Implementation Package

## Project Overview

This package contains everything you need to add three powerful AI-powered CLI commands to your agentic orchestration toolkit:

1. **Web Search Command** - OpenAI-powered web research with citations
2. **Image Generation Command** - DALL-E 3 image creation
3. **Design Feedback Command** - Playwright screenshots + Gemini AI design analysis

## What's Included

### 📁 Core Implementation Files

1. **WebSearchCommand.ts** (357 lines)
   - OpenAI Responses API integration
   - Web search with citations
   - Markdown output formatting
   - Error handling and validation

2. **ImageGenerateCommand.ts** (262 lines)
   - DALL-E 3 API integration
   - Multiple size/quality options
   - Metadata tracking
   - Image download and storage

3. **DesignFeedbackCommand.ts** (298 lines)
   - Playwright browser automation
   - Screenshot capture (viewport/fullpage)
   - Gemini AI analysis integration
   - Comprehensive design feedback

### 📚 Documentation Files

1. **IMPLEMENTATION_GUIDE.md** - Complete step-by-step setup guide
2. **QUICK_START.md** - Command reference and examples
3. **project_plan.md** - Technical architecture and planning
4. **.env.example** - Environment variable template
5. **example-index.ts** - Command registration example

## Quick Setup (10 minutes)

### Step 1: Install Dependencies

```bash
npm install openai @google/genai playwright dotenv
npm install --save-dev @types/node typescript
npx playwright install chromium
```

### Step 2: Configure API Keys

Create `.env` file:
```
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key
```

### Step 3: Copy Files

```bash
cp WebSearchCommand.ts src/commands/
cp ImageGenerateCommand.ts src/commands/
cp DesignFeedbackCommand.ts src/commands/
```

### Step 4: Register Commands

Update your `src/index.ts`:
```typescript
import { WebSearchCommand } from './commands/WebSearchCommand';
import { ImageGenerateCommand } from './commands/ImageGenerateCommand';
import { DesignFeedbackCommand } from './commands/DesignFeedbackCommand';

const commands = [
  new WebSearchCommand(),
  new ImageGenerateCommand(),
  new DesignFeedbackCommand(),
];
```

### Step 5: Test

```bash
npm run dev -- web-search "AI trends 2024"
npm run dev -- image-generate "futuristic city" --quality hd
npm run dev -- design-feedback "https://example.com" --fullpage
```

## Command Summary

### web-search
```bash
npm run dev -- web-search "your query" [--output filename.md]
```
- **Input:** Search query string
- **Output:** Markdown file in `references/`
- **Cost:** ~$0.01-$0.05 per search
- **Use Cases:** Research, fact-finding, market analysis

### image-generate
```bash
npm run dev -- image-generate "prompt" [--size SIZE] [--quality QUALITY]
```
- **Input:** Image description prompt
- **Output:** PNG image in `images/` + metadata JSON
- **Cost:** $0.04-$0.12 per image
- **Sizes:** 1024x1024, 1024x1792, 1792x1024
- **Quality:** standard, hd
- **Use Cases:** Asset creation, mockups, illustrations

### design-feedback
```bash
npm run dev -- design-feedback "URL" [--viewport WxH] [--fullpage]
```
- **Input:** Website URL
- **Output:** Screenshot in `screenshots/` + feedback in `references/design_feedback/`
- **Cost:** Free (Gemini free tier)
- **Use Cases:** Design review, competitor analysis, UX audit

## Technical Architecture

### Web Search Implementation

**Technology Stack:**
- OpenAI Responses API (GPT-4o)
- Built-in web_search tool
- Markdown formatting

**Data Flow:**
1. User provides search query
2. Command sends query to OpenAI with web_search tool enabled
3. OpenAI searches web and synthesizes results
4. Results formatted as markdown with citations
5. Saved to `references/` directory

**Key Features:**
- Automatic citation extraction
- Source link preservation
- Timestamp and metadata tracking
- Custom output filename support

### Image Generation Implementation

**Technology Stack:**
- OpenAI Images API (DALL-E 3)
- HTTPS download module
- JSON metadata storage

**Data Flow:**
1. User provides image prompt
2. Command sends to DALL-E 3 with size/quality params
3. OpenAI generates image and returns URL
4. Image downloaded via HTTPS
5. Saved to `images/` with metadata JSON

**Key Features:**
- Multiple size options
- HD quality support
- Revised prompt tracking
- Cost estimation display

### Design Feedback Implementation

**Technology Stack:**
- Playwright (browser automation)
- Chromium browser
- Google Gemini 2.0 Flash
- Base64 image encoding

**Data Flow:**
1. User provides website URL
2. Playwright launches headless browser
3. Browser loads page and captures screenshot
4. Screenshot converted to base64
5. Sent to Gemini with design analysis prompt
6. AI feedback generated and formatted
7. Both screenshot and feedback saved

**Key Features:**
- Viewport customization
- Full page screenshot support
- Comprehensive design analysis
- Accessibility and UX review

## Error Handling

All commands include robust error handling for:
- Missing API keys
- Invalid input formats
- Network failures
- API rate limits
- File system errors

Each error provides:
- Clear error message
- Specific solution
- Helpful links where appropriate

## File Organization

```
project-root/
├── src/
│   ├── commands/
│   │   ├── WebSearchCommand.ts
│   │   ├── ImageGenerateCommand.ts
│   │   └── DesignFeedbackCommand.ts
│   └── index.ts
├── references/
│   ├── design_feedback/
│   │   └── [feedback files].md
│   └── [search results].md
├── images/
│   ├── [generated images].png
│   └── [metadata].json
├── screenshots/
│   └── [website screenshots].png
├── .env
└── .env.example
```

## API Cost Breakdown

### OpenAI Costs (as of 2024)

**Web Search (GPT-4o):**
- Input: $2.50 per 1M tokens
- Output: $10.00 per 1M tokens
- Typical search: ~1,000-5,000 tokens
- **Estimated cost: $0.01-$0.05 per search**

**Image Generation (DALL-E 3):**
- 1024×1024 standard: $0.04
- 1024×1024 HD: $0.08
- 1024×1792 standard: $0.08
- 1024×1792 HD: $0.12
- 1792×1024 standard: $0.08
- 1792×1024 HD: $0.12

### Gemini Costs

**Free Tier:**
- 60 requests per minute
- 1,500 requests per day
- 1 million tokens per month

**Paid Tier (if needed):**
- $0.125 per 1M input tokens
- $0.375 per 1M output tokens

## Best Practices

### Web Search
✅ Be specific and detailed in queries
✅ Include year for time-sensitive topics
✅ Review citations before using information
✅ Save important searches with custom filenames
❌ Don't rely solely on web search for critical decisions

### Image Generation
✅ Use descriptive, detailed prompts
✅ Start with standard quality to test
✅ Review revised prompts to learn
✅ Save metadata for future reference
❌ Don't expect exact reproduction of real people/brands

### Design Feedback
✅ Test on publicly accessible URLs
✅ Use --fullpage for comprehensive review
✅ Compare multiple sites for context
✅ Try different viewport sizes
❌ Don't use for sites requiring authentication

## Workflow Examples

### 1. Content Creation Workflow
```bash
# Research topic
npm run dev -- web-search "modern web design trends 2024"

# Generate hero image
npm run dev -- image-generate "modern minimalist website hero section" --size 1792x1024 --quality hd

# Analyze inspiration sites
npm run dev -- design-feedback "https://awwwards.com/sites/some-award-winner" --fullpage
```

### 2. Competitor Analysis Workflow
```bash
# Research competitor
npm run dev -- web-search "CompanyName product features pricing"

# Screenshot their site
npm run dev -- design-feedback "https://competitor.com" --fullpage

# Generate alternative concepts
npm run dev -- image-generate "modern SaaS dashboard design" --quality hd
```

### 3. Design System Creation
```bash
# Research design systems
npm run dev -- web-search "design system best practices 2024"

# Analyze examples
npm run dev -- design-feedback "https://material.io" --fullpage
npm run dev -- design-feedback "https://carbon.now.sh" --fullpage

# Generate visual concepts
npm run dev -- image-generate "modern design system color palette showcase"
```

## Troubleshooting Guide

### Issue: Commands not found
**Solution:** Ensure you're using the correct syntax with `--`:
```bash
npm run dev -- command-name "argument"
```

### Issue: API key errors
**Solution:** 
1. Check `.env` file exists in project root
2. Verify keys are correctly formatted
3. Test keys at provider dashboards
4. Restart terminal/IDE after adding keys

### Issue: Playwright fails
**Solution:**
```bash
npx playwright install chromium
# If that fails, install all browsers:
npx playwright install
```

### Issue: TypeScript errors
**Solution:**
```bash
npm run build
# or
npx tsc
```

### Issue: Module not found
**Solution:**
```bash
npm install
# or specifically:
npm install openai @google/genai playwright dotenv
```

## Next Steps

1. **Test each command** individually to verify setup
2. **Review outputs** to understand file structure
3. **Customize commands** for your specific needs
4. **Create workflows** combining multiple commands
5. **Add logging** for production use
6. **Implement rate limiting** for API protection
7. **Add progress bars** for better UX
8. **Create batch scripts** for common tasks

## Support Resources

- **OpenAI Documentation:** https://platform.openai.com/docs
- **Gemini Documentation:** https://ai.google.dev/docs
- **Playwright Documentation:** https://playwright.dev
- **TypeScript Handbook:** https://www.typescriptlang.org/docs/

## License & Usage

These command implementations are provided as examples for your toolkit. Feel free to:
- Modify for your specific needs
- Add additional features
- Integrate with other services
- Share with your team

## Credits

Built using:
- OpenAI GPT-4o and DALL-E 3
- Google Gemini 2.0 Flash
- Playwright browser automation
- TypeScript for type safety

---

**Ready to build?** Start with QUICK_START.md for the fastest path to working commands!
