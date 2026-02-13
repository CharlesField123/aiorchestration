#!/usr/bin/env node

/**
 * CLI AI Toolkit - Main Entry Point
 * 
 * This file registers all available commands and handles command execution.
 */

import { WebSearchCommand } from './commands/WebSearchCommand';
import { ImageGenerateCommand } from './commands/ImageGenerateCommand';
import { DesignFeedbackCommand } from './commands/DesignFeedbackCommand';

// Command interface (should be in a shared types file)
interface Command {
  name: string;
  description: string;
  execute(args: string[]): Promise<void>;
}

// Register all available commands
const commands: Command[] = [
  new WebSearchCommand(),
  new ImageGenerateCommand(),
  new DesignFeedbackCommand(),
  // Add your existing commands here as well
];

/**
 * Display available commands
 */
function displayHelp(): void {
  console.log('CLI AI Toolkit - Available Commands:\n');
  
  commands.forEach(cmd => {
    console.log(`  ${cmd.name.padEnd(20)} ${cmd.description}`);
  });
  
  console.log('\nUsage:');
  console.log('  npm run dev -- <command> [arguments]\n');
  
  console.log('Examples:');
  console.log('  npm run dev -- web-search "latest AI news"');
  console.log('  npm run dev -- image-generate "sunset over mountains" --quality hd');
  console.log('  npm run dev -- design-feedback "https://example.com" --fullpage');
  console.log('');
}

/**
 * Main execution function
 */
async function main(): Promise<void> {
  // Get command name from arguments
  const commandName = process.argv[2];
  
  // Show help if no command provided
  if (!commandName || commandName === 'help' || commandName === '--help' || commandName === '-h') {
    displayHelp();
    return;
  }
  
  // Find the command
  const command = commands.find(cmd => cmd.name === commandName);
  
  if (!command) {
    console.error(`❌ Unknown command: ${commandName}\n`);
    displayHelp();
    process.exit(1);
  }
  
  // Execute the command with remaining arguments
  try {
    const args = process.argv.slice(3);
    await command.execute(args);
  } catch (error) {
    console.error('❌ Command execution failed:', error);
    process.exit(1);
  }
}

// Run the CLI
main().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
