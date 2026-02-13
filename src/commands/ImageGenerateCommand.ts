import OpenAI from 'openai';
import * as fs from 'fs/promises';
import * as path from 'path';
import * as https from 'https';
import * as dotenv from 'dotenv';

dotenv.config();

export interface Command {
  name: string;
  description: string;
  execute(args: string[]): Promise<void>;
}

type ImageSize = '1024x1024' | '1024x1792' | '1792x1024';
type ImageQuality = 'standard' | 'hd';

export class ImageGenerateCommand implements Command {
  name = 'image-generate';
  description = 'Generate images using OpenAI DALL-E 3 and save to images/';

  private openai: OpenAI;
  private outputDir = 'images';

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY not found in .env file');
    }
    this.openai = new OpenAI({ apiKey });
  }

  async execute(args: string[]): Promise<void> {
    try {
      // Parse arguments
      const prompt = this.parsePrompt(args);
      const size = this.parseSize(args);
      const quality = this.parseQuality(args);

      console.log(`🎨 Generating image with DALL-E 3...`);
      console.log(`📝 Prompt: "${prompt}"`);
      console.log(`📐 Size: ${size}`);
      console.log(`✨ Quality: ${quality}`);
      console.log('⏳ Please wait, this may take 10-30 seconds...\n');

      // Generate image using DALL-E 3
      const response = await this.openai.images.generate({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: size,
        quality: quality,
        response_format: 'url',
      });

      const imageUrl = response.data[0]?.url;
      if (!imageUrl) {
        throw new Error('No image URL returned from API');
      }

      // Get revised prompt if available
      const revisedPrompt = response.data[0]?.revised_prompt;
      if (revisedPrompt) {
        console.log(`🔄 Revised prompt: "${revisedPrompt}"\n`);
      }

      // Generate filename
      const filename = this.generateFilename(prompt);
      const filepath = path.join(this.outputDir, filename);

      // Ensure output directory exists
      await this.ensureDirectoryExists(this.outputDir);

      // Download and save image
      await this.downloadImage(imageUrl, filepath);

      // Save metadata
      await this.saveMetadata(filepath, prompt, revisedPrompt, size, quality);

      console.log('✅ Image generated successfully!');
      console.log(`🖼️  Image saved to: ${filepath}`);
      console.log(`📋 Metadata saved to: ${filepath.replace('.png', '-metadata.json')}`);
      
      // Display pricing info
      this.displayPricingInfo(size, quality);

    } catch (error) {
      this.handleError(error);
    }
  }

  private parsePrompt(args: string[]): string {
    const promptArg = args.find(arg => !arg.startsWith('--'));
    if (!promptArg) {
      throw new Error('Please provide an image prompt');
    }
    return promptArg;
  }

  private parseSize(args: string[]): ImageSize {
    const sizeIndex = args.findIndex(arg => arg === '--size');
    if (sizeIndex !== -1 && args[sizeIndex + 1]) {
      const size = args[sizeIndex + 1];
      if (this.isValidSize(size)) {
        return size as ImageSize;
      }
      throw new Error(`Invalid size: ${size}. Valid options: 1024x1024, 1024x1792, 1792x1024`);
    }
    return '1024x1024'; // default
  }

  private parseQuality(args: string[]): ImageQuality {
    const qualityIndex = args.findIndex(arg => arg === '--quality');
    if (qualityIndex !== -1 && args[qualityIndex + 1]) {
      const quality = args[qualityIndex + 1];
      if (quality === 'standard' || quality === 'hd') {
        return quality;
      }
      throw new Error(`Invalid quality: ${quality}. Valid options: standard, hd`);
    }
    return 'standard'; // default
  }

  private isValidSize(size: string): boolean {
    return ['1024x1024', '1024x1792', '1792x1024'].includes(size);
  }

  private generateFilename(prompt: string): string {
    const slug = prompt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 40);
    
    const timestamp = Date.now();
    return `${timestamp}-${slug}.png`;
  }

  private async downloadImage(url: string, filepath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      https.get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download image: ${response.statusCode}`));
          return;
        }

        const fileStream = require('fs').createWriteStream(filepath);
        response.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });

        fileStream.on('error', (err: Error) => {
          require('fs').unlink(filepath, () => {}); // Delete partial file
          reject(err);
        });
      }).on('error', reject);
    });
  }

  private async saveMetadata(
    filepath: string,
    prompt: string,
    revisedPrompt: string | undefined,
    size: ImageSize,
    quality: ImageQuality
  ): Promise<void> {
    const metadata = {
      originalPrompt: prompt,
      revisedPrompt: revisedPrompt,
      size: size,
      quality: quality,
      model: 'dall-e-3',
      generatedAt: new Date().toISOString(),
      filepath: filepath,
    };

    const metadataPath = filepath.replace('.png', '-metadata.json');
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), 'utf-8');
  }

  private async ensureDirectoryExists(dir: string): Promise<void> {
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  private displayPricingInfo(size: ImageSize, quality: ImageQuality): void {
    let cost = 0.04; // standard 1024x1024 base price
    
    if (quality === 'hd') {
      if (size === '1024x1024') cost = 0.08;
      else if (size === '1024x1792' || size === '1792x1024') cost = 0.12;
    } else {
      if (size === '1024x1792' || size === '1792x1024') cost = 0.08;
    }

    console.log(`\n💰 Estimated cost: $${cost.toFixed(2)} USD`);
  }

  private handleError(error: unknown): void {
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        console.error('❌ Error: Invalid or missing OpenAI API key');
        console.error('Please set OPENAI_API_KEY in your .env file');
      } else if (error.message.includes('content_policy_violation')) {
        console.error('❌ Error: Content policy violation');
        console.error('Your prompt may have been rejected by content filters. Try rephrasing.');
      } else {
        console.error('❌ Error:', error.message);
      }
    } else {
      console.error('❌ An unexpected error occurred');
    }
    process.exit(1);
  }
}
