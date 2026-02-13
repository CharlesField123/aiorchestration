# CLI AI Toolkit - Implementation Guide

This guide will help you build and implement three powerful CLI commands for your agentic orchestration toolkit:

1. **Web Search** - Research assistant using OpenAI with web search
2. **Image Generation** - Create images using DALL-E 3
3. **Design Feedback** - Screenshot websites and get AI design critiques

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API account with credits
- Google Gemini API key

## Step 1: Install Dependencies

First, install the required npm packages:

```bash
npm install openai @google/genai playwright dotenv
npm install --save-dev @types/node typescript
```

Install Playwright browsers (required for screenshots):

```bash
npx playwright install chromium
```

## Step 2: Set Up Environment Variables

Create a `.env` file in your project root:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```
OPENAI_API_KEY=sk-your-openai-key-here
GEMINI_API_KEY=your-gemini-key-here
```

### Getting API Keys

**OpenAI API Key:**
1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy and save your key

**Gemini API Key:**
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API key"
4. Copy and save your key

## Step 3: Add Commands to Your Project

Copy the three command files to your `src/commands/` directory:

```bash
# Create commands directory if it doesn't exist
mkdir -p src/commands

# Copy command files
cp WebSearchCommand.ts src/commands/
cp ImageGenerateCommand.ts src/commands/
cp DesignFeedbackCommand.ts src/commands/
```

## Step 4: Register Commands in index.ts

Update your `src/index.ts` to register the new commands:

```typescript
import { WebSearchCommand } from './commands/WebSearchCommand';
import { ImageGenerateCommand } from './commands/ImageGenerateCommand';
import { DesignFeedbackCommand } from './commands/DesignFeedbackCommand';

// Register commands
const commands = [
  new WebSearchCommand(),
  new ImageGenerateCommand(),
  new DesignFeedbackCommand(),
  // ... your other commands
];

// Command execution logic
const commandName = process.argv[2];
const command = commands.find(cmd => cmd.name === commandName);

if (command) {
  const args = process.argv.slice(3);
  command.execute(args);
} else {
  console.log('Available commands:');
  commands.forEach(cmd => {
    console.log(`  ${cmd.name} - ${cmd.description}`);
  });
}
```

## Step 5: Test Each Command

### Test Web Search

```bash
npm run dev -- web-search "latest developments in AI agents"
```

Expected output:
- Console shows search progress
- Results saved to `references/YYYY-MM-DD-query-slug.md`
- Includes citations and sources

### Test Image Generation

```bash
npm run dev -- image-generate "a futuristic city at sunset" --size 1024x1024 --quality hd
```

Expected output:
- Console shows generation progress
- Image saved to `images/TIMESTAMP-prompt-slug.png`
- Metadata saved to `images/TIMESTAMP-prompt-slug-metadata.json`

### Test Design Feedback

```bash
npm run dev -- design-feedback "https://example.com" --fullpage
```

Expected output:
- Console shows screenshot and analysis progress
- Screenshot saved to `screenshots/TIMESTAMP-url-slug.png`
- Feedback saved to `references/design_feedback/TIMESTAMP-url-slug-feedback.md`

## Usage Examples

### Web Search Command

Basic search:
```bash
npm run dev -- web-search "quantum computing breakthroughs 2024"
```

Custom output filename:
```bash
npm run dev -- web-search "AI safety research" --output ai-safety-report.md
```

### Image Generate Command

Standard quality:
```bash
npm run dev -- image-generate "a serene mountain landscape"
```

HD quality with portrait orientation:
```bash
npm run dev -- image-generate "cyberpunk city street" --size 1024x1792 --quality hd
```

Landscape orientation:
```bash
npm run dev -- image-generate "wide ocean sunset" --size 1792x1024
```

### Design Feedback Command

Basic screenshot:
```bash
npm run dev -- design-feedback "https://stripe.com"
```

Full page with custom viewport:
```bash
npm run dev -- design-feedback "https://github.com" --viewport 1280x800 --fullpage
```

## Troubleshooting

### "OPENAI_API_KEY not found"
- Ensure `.env` file exists in project root
- Check that the key starts with `sk-`
- Restart your terminal after creating `.env`

### "GEMINI_API_KEY not found"
- Verify the key is in `.env`
- Check the key is valid at https://aistudio.google.com/app/apikey

### Playwright browser not found
- Run: `npx playwright install chromium`
- Ensure you have sufficient disk space

### Image generation fails
- Check you have sufficient OpenAI credits
- Verify your prompt doesn't violate content policies
- Try a different prompt

### Screenshot times out
- Try a simpler URL
- Check your internet connection
- Increase timeout in DesignFeedbackCommand.ts (line 58)

## Cost Estimates

**Web Search:**
- ~$0.01 - $0.05 per search (depending on complexity)
- Uses GPT-4o model

**Image Generation:**
- Standard 1024x1024: $0.04
- HD 1024x1024: $0.08
- Standard 1024x1792 or 1792x1024: $0.08
- HD 1024x1792 or 1792x1024: $0.12

**Design Feedback:**
- Screenshot: Free (Playwright)
- Gemini analysis: Free tier available (60 requests/minute)

## Best Practices

1. **Web Search:**
   - Be specific in your queries
   - Review results before relying on them
   - Check citations and sources

2. **Image Generation:**
   - Use descriptive, detailed prompts
   - Start with standard quality to save costs
   - Review revised prompts to understand how DALL-E interpreted your input

3. **Design Feedback:**
   - Test on publicly accessible URLs
   - Use `--fullpage` for comprehensive analysis
   - Review screenshots before relying on feedback

## Next Steps

1. Create a workflow combining all three commands
2. Automate common tasks with shell scripts
3. Add your own custom commands
4. Integrate with other tools and APIs

## Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Playwright Documentation](https://playwright.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
