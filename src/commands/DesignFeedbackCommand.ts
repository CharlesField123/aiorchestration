import { chromium, Browser } from 'playwright';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

export interface Command {
  name: string;
  description: string;
  execute(args: string[]): Promise<void>;
}

export class DesignFeedbackCommand implements Command {
  name = 'design-feedback';
  description = 'Take screenshot of website and get AI design feedback using Gemini';

  private genAI: GoogleGenerativeAI;
  private screenshotDir = 'screenshots';
  private feedbackDir = 'references/design_feedback';

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found in .env file');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async execute(args: string[]): Promise<void> {
    let browser: Browser | null = null;

    try {
      // Parse arguments
      const url = this.parseUrl(args);
      const viewport = this.parseViewport(args);
      const fullPage = this.parseFullPage(args);

      console.log(`📸 Taking screenshot of: ${url}`);
      console.log(`🖥️  Viewport: ${viewport.width}x${viewport.height}`);
      console.log(`📄 Full page: ${fullPage ? 'Yes' : 'No'}`);
      console.log('⏳ Launching browser...\n');

      // Launch Playwright browser
      browser = await chromium.launch({ 
        headless: true,
        args: ['--disable-blink-features=AutomationControlled']
      });

      const context = await browser.newContext({
        viewport: viewport,
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      });

      const page = await context.newPage();

      // Navigate to URL
      console.log('🌐 Loading page...');
      await page.goto(url, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });

      // Wait a bit for dynamic content
      await page.waitForTimeout(2000);

      // Ensure output directories exist
      await this.ensureDirectoryExists(this.screenshotDir);
      await this.ensureDirectoryExists(this.feedbackDir);

      // Generate filename
      const timestamp = Date.now();
      const urlSlug = this.generateUrlSlug(url);
      const screenshotFilename = `${timestamp}-${urlSlug}.png`;
      const screenshotPath = path.join(this.screenshotDir, screenshotFilename);

      // Take screenshot
      console.log('📸 Capturing screenshot...');
      const screenshotBuffer = await page.screenshot({ 
        path: screenshotPath,
        fullPage: fullPage,
        type: 'png'
      });

      console.log(`✅ Screenshot saved to: ${screenshotPath}\n`);

      // Close browser
      await browser.close();
      browser = null;

      // Get design feedback from Gemini
      console.log('🤖 Analyzing design with Gemini AI...');
      const feedback = await this.getDesignFeedback(screenshotBuffer, url);

      // Save feedback
      const feedbackFilename = `${timestamp}-${urlSlug}-feedback.md`;
      const feedbackPath = path.join(this.feedbackDir, feedbackFilename);
      const feedbackMarkdown = this.formatFeedback(url, feedback, screenshotPath);
      
      await fs.writeFile(feedbackPath, feedbackMarkdown, 'utf-8');

      console.log('✅ Design analysis completed!');
      console.log(`📋 Feedback saved to: ${feedbackPath}\n`);
      console.log('--- Design Feedback Preview ---');
      console.log(this.getPreview(feedback, 400));

    } catch (error) {
      this.handleError(error);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  private async getDesignFeedback(screenshotBuffer: Buffer, url: string): Promise<string> {
    try {
      // Initialize the model
      const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      // Convert buffer to base64
      const base64Image = screenshotBuffer.toString('base64');

      const prompt = `You are an expert UI/UX designer and web design critic. Analyze this website screenshot and provide comprehensive design feedback.

Website URL: ${url}

Please provide feedback on:

1. **Visual Hierarchy & Layout**
   - Is the layout clear and well-organized?
   - Does the visual hierarchy guide the user's attention effectively?
   - Are there any spacing or alignment issues?

2. **Typography**
   - Font choices and readability
   - Text sizing and hierarchy
   - Line height and spacing

3. **Color Scheme**
   - Color palette effectiveness
   - Contrast and accessibility
   - Brand consistency

4. **User Experience**
   - Navigation clarity
   - Call-to-action visibility
   - Mobile responsiveness considerations

5. **Overall Impression**
   - What works well?
   - What could be improved?
   - Specific actionable recommendations

Please be specific, constructive, and provide actionable suggestions for improvement.`;

      // Generate content with image
      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image
          }
        }
      ]);

      const response = result.response;
      const text = response.text();
      
      return text || 'No feedback generated';

    } catch (error) {
      console.error('Error getting feedback from Gemini:', error);
      if (error instanceof Error) {
        throw new Error(`Failed to get design feedback from Gemini API: ${error.message}`);
      }
      throw new Error('Failed to get design feedback from Gemini API');
    }
  }

  private parseUrl(args: string[]): string {
    const urlArg = args.find(arg => !arg.startsWith('--'));
    if (!urlArg) {
      throw new Error('Please provide a website URL');
    }

    // Add https:// if not present
    if (!urlArg.startsWith('http://') && !urlArg.startsWith('https://')) {
      return `https://${urlArg}`;
    }

    return urlArg;
  }

  private parseViewport(args: string[]): { width: number; height: number } {
    const viewportIndex = args.findIndex(arg => arg === '--viewport');
    if (viewportIndex !== -1 && args[viewportIndex + 1]) {
      const viewportStr = args[viewportIndex + 1];
      const match = viewportStr.match(/^(\d+)x(\d+)$/);
      if (match) {
        return {
          width: parseInt(match[1]),
          height: parseInt(match[2])
        };
      }
      throw new Error(`Invalid viewport format: ${viewportStr}. Use format: WIDTHxHEIGHT (e.g., 1920x1080)`);
    }
    return { width: 1920, height: 1080 }; // default
  }

  private parseFullPage(args: string[]): boolean {
    return args.includes('--fullpage');
  }

  private generateUrlSlug(url: string): string {
    try {
      const urlObj = new URL(url);
      const hostname = urlObj.hostname.replace(/^www\./, '');
      const pathname = urlObj.pathname.replace(/\//g, '-').replace(/^-|-$/g, '');
      const slug = pathname ? `${hostname}${pathname}` : hostname;
      return slug.substring(0, 50);
    } catch {
      return 'website';
    }
  }

  private formatFeedback(url: string, feedback: string, screenshotPath: string): string {
    const date = new Date().toISOString();
    return `# Design Feedback Report

**Website:** ${url}
**Date:** ${date}
**Screenshot:** ${screenshotPath}
**Tool:** Gemini AI Design Analysis

---

${feedback}

---

*Generated by CLI AI Toolkit - Design Feedback Command*
`;
  }

  private getPreview(content: string, maxLength: number = 400): string {
    const preview = content.substring(0, maxLength);
    return preview.length < content.length ? `${preview}...\n\n(See full feedback in saved file)` : preview;
  }

  private async ensureDirectoryExists(dir: string): Promise<void> {
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  private handleError(error: unknown): void {
    if (error instanceof Error) {
      if (error.message.includes('GEMINI_API_KEY')) {
        console.error('❌ Error: Invalid or missing Gemini API key');
        console.error('Please set GEMINI_API_KEY in your .env file');
        console.error('Get your API key from: https://aistudio.google.com/app/apikey');
      } else if (error.message.includes('net::ERR')) {
        console.error('❌ Error: Failed to load URL');
        console.error('Please check that the URL is valid and accessible');
      } else if (error.message.includes('Timeout')) {
        console.error('❌ Error: Page load timeout');
        console.error('The page took too long to load. Try again or use a different URL.');
      } else {
        console.error('❌ Error:', error.message);
      }
    } else {
      console.error('❌ An unexpected error occurred');
    }
    process.exit(1);
  }
}