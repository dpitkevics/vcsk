#!/usr/bin/env node

/**
 * Project Setup Script
 * 
 * Welcome! This script will help you get your project ready to use.
 * 
 * It will:
 * - Check if you have the tools you need (Git and Supabase CLI)
 * - Help you install them if needed
 * - Set up your database (if you're using Supabase)
 * - Help you connect your project to GitHub for saving your work
 * 
 * Don't worry if something seems complicated - we'll guide you through it step by step!
 * 
 * Run with: npm run setup
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const os = require('os');

// Load environment variables from .env.local
function loadEnv() {
  const envPath = path.join(process.cwd(), '.env.local');
  
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const env = {};
  
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        env[key.trim()] = valueParts.join('=').trim();
      }
    }
  });

  return env;
}

// Console styling helpers
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  dim: '\x1b[2m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  console.log(`\n${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
  console.log(`${colors.blue}[Step ${step}]${colors.reset} ${message}`);
  console.log(`${colors.blue}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}`);
}

function logSuccess(message) {
  console.log(`${colors.green}✓${colors.reset} ${message}`);
}

function logWarning(message) {
  console.log(`${colors.yellow}⚠${colors.reset} ${message}`);
}

function logError(message) {
  console.log(`${colors.red}✗${colors.reset} ${message}`);
}

function logInfo(message) {
  console.log(`${colors.dim}  ${message}${colors.reset}`);
}

// Check if Supabase is configured
function checkSupabase(env) {
  return !!(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

// Check if Stripe is configured
function checkStripe(env) {
  return !!(env.STRIPE_SECRET_KEY && env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
}

// Execute shell command
function execCommand(command, options = {}) {
  const { execSync } = require('child_process');
  try {
    const output = execSync(command, { 
      encoding: 'utf-8',
      stdio: options.silent ? 'pipe' : 'inherit',
      ...options 
    });
    return { success: true, output };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Check if Git is installed
function checkGit() {
  const result = execCommand('git --version', { silent: true });
  return result.success;
}

// Check if Supabase CLI is installed
function checkSupabaseCLI() {
  const result = execCommand('supabase --version', { silent: true });
  return result.success;
}

// Get platform information
function getPlatform() {
  const platform = os.platform();
  return {
    isMac: platform === 'darwin',
    isLinux: platform === 'linux',
    isWindows: platform === 'win32',
    platform
  };
}

// Ask user a yes/no question (beginner-friendly)
function askQuestion(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(`\n  ${question}\n  ${colors.dim}Type "yes" or "y" to continue, or "no" or "n" to skip:${colors.reset} `, (answer) => {
      rl.close();
      const normalized = answer.toLowerCase().trim();
      resolve(normalized === 'y' || normalized === 'yes');
    });
  });
}

// Try to install Git (with friendly explanations)
async function tryInstallGit() {
  const platform = getPlatform();
  
  logInfo('What is Git? Git helps you save and track changes to your code. Think of it like a time machine for your project!');
  
  if (platform.isWindows) {
    logWarning('We can\'t automatically install Git on Windows, but it\'s easy to do manually!');
    console.log(`\n  ${colors.green}Here's how to install Git on Windows:${colors.reset}`);
    console.log(`  ${colors.dim}1. Open your web browser and go to: ${colors.blue}https://git-scm.com/download/win${colors.reset}`);
    console.log(`  ${colors.dim}2. Click the download button (it will download an installer)${colors.reset}`);
    console.log(`  ${colors.dim}3. Double-click the downloaded file to run the installer${colors.reset}`);
    console.log(`  ${colors.dim}4. Click "Next" through all the steps (the default options are fine)${colors.reset}`);
    console.log(`  ${colors.dim}5. After installation, close this terminal and open a new one${colors.reset}`);
    console.log(`  ${colors.dim}6. Come back here and run: ${colors.blue}npm run setup${colors.reset} again`);
    console.log(`\n  ${colors.yellow}💡 Don't worry - this is a one-time setup!${colors.reset}`);
    return false;
  }

  if (platform.isMac) {
    const brewCheck = execCommand('brew --version', { silent: true });
    if (!brewCheck.success) {
      logWarning('We need Homebrew to install Git automatically.');
      console.log(`\n  ${colors.green}Option 1: Install Homebrew first (recommended)${colors.reset}`);
      console.log(`  ${colors.dim}1. Copy this command: ${colors.blue}/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"${colors.reset}`);
      console.log(`  ${colors.dim}2. Paste it in your terminal and press Enter${colors.reset}`);
      console.log(`  ${colors.dim}3. Follow the instructions (it will ask for your password)${colors.reset}`);
      console.log(`  ${colors.dim}4. Then run: ${colors.blue}brew install git${colors.reset}`);
      console.log(`  ${colors.dim}5. Come back and run: ${colors.blue}npm run setup${colors.reset} again`);
      console.log(`\n  ${colors.green}Option 2: Install Git manually${colors.reset}`);
      console.log(`  ${colors.dim}Visit: ${colors.blue}https://git-scm.com/download/mac${colors.reset}`);
      return false;
    }

    logInfo('Great! We found Homebrew. Installing Git now...');
    logInfo('This might take a minute. Please wait...');
    const installResult = execCommand('brew install git');
    if (installResult.success) {
      logSuccess('Git installed successfully! 🎉');
    }
    return installResult.success;
  }

  if (platform.isLinux) {
    logWarning('Installing Git on Linux requires administrator access.');
    console.log(`\n  ${colors.green}Here's how to install Git:${colors.reset}`);
    console.log(`  ${colors.dim}Copy and paste one of these commands in your terminal:${colors.reset}`);
    console.log(`  ${colors.dim}• For Ubuntu/Debian: ${colors.blue}sudo apt-get update && sudo apt-get install git${colors.reset}`);
    console.log(`  ${colors.dim}• For Red Hat/CentOS: ${colors.blue}sudo yum install git${colors.reset}`);
    console.log(`  ${colors.dim}• For Fedora: ${colors.blue}sudo dnf install git${colors.reset}`);
    console.log(`\n  ${colors.yellow}💡 You'll be asked for your password - that's normal!${colors.reset}`);
    console.log(`  ${colors.dim}After installing, run: ${colors.blue}npm run setup${colors.reset} again`);
    return false;
  }

  return false;
}

// Try to install Supabase CLI (with friendly explanations)
async function tryInstallSupabaseCLI() {
  const platform = getPlatform();
  
  logInfo('What is Supabase CLI? It\'s a tool that helps you manage your database. You only need this if you\'re using Supabase for your project.');
  
  if (platform.isMac) {
    const brewCheck = execCommand('brew --version', { silent: true });
    if (!brewCheck.success) {
      logWarning('We need Homebrew to install Supabase CLI automatically.');
      console.log(`\n  ${colors.green}Option 1: Install Homebrew first (recommended)${colors.reset}`);
      console.log(`  ${colors.dim}1. Copy this command: ${colors.blue}/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"${colors.reset}`);
      console.log(`  ${colors.dim}2. Paste it in your terminal and press Enter${colors.reset}`);
      console.log(`  ${colors.dim}3. Then run: ${colors.blue}brew install supabase/tap/supabase${colors.reset}`);
      console.log(`\n  ${colors.green}Option 2: Install using npm (easier)${colors.reset}`);
      console.log(`  ${colors.dim}Run: ${colors.blue}npm install -g supabase${colors.reset}`);
      return false;
    }

    logInfo('Installing Supabase CLI using Homebrew...');
    logInfo('This might take a minute. Please wait...');
    const installResult = execCommand('brew install supabase/tap/supabase');
    if (installResult.success) {
      logSuccess('Supabase CLI installed successfully! 🎉');
    }
    return installResult.success;
  }

  if (platform.isLinux || platform.isWindows) {
    logInfo('Installing Supabase CLI using npm...');
    logInfo('This might take a minute. Please wait...');
    const installResult = execCommand('npm install -g supabase');
    if (installResult.success) {
      logSuccess('Supabase CLI installed successfully! 🎉');
    }
    return installResult.success;
  }

  return false;
}

// Show Git installation instructions (beginner-friendly)
function showGitInstallInstructions() {
  const platform = getPlatform();
  
  console.log(`\n  ${colors.green}📚 How to Install Git:${colors.reset}`);
  
  if (platform.isMac) {
    console.log(`  ${colors.dim}1. First, install Homebrew (a package manager for Mac):${colors.reset}`);
    console.log(`     ${colors.blue}/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"${colors.reset}`);
    console.log(`  ${colors.dim}2. Then install Git: ${colors.blue}brew install git${colors.reset}`);
    console.log(`  ${colors.dim}3. Come back here and run: ${colors.blue}npm run setup${colors.reset} again`);
  } else if (platform.isLinux) {
    console.log(`  ${colors.dim}Copy and paste one of these commands:${colors.reset}`);
    console.log(`  ${colors.dim}• Ubuntu/Debian: ${colors.blue}sudo apt-get update && sudo apt-get install git${colors.reset}`);
    console.log(`  ${colors.dim}• Red Hat/CentOS: ${colors.blue}sudo yum install git${colors.reset}`);
    console.log(`  ${colors.dim}• Fedora: ${colors.blue}sudo dnf install git${colors.reset}`);
    console.log(`  ${colors.dim}After installing, run: ${colors.blue}npm run setup${colors.reset} again`);
  } else if (platform.isWindows) {
    console.log(`  ${colors.dim}1. Open your web browser${colors.reset}`);
    console.log(`  ${colors.dim}2. Go to: ${colors.blue}https://git-scm.com/download/win${colors.reset}`);
    console.log(`  ${colors.dim}3. Click the big download button${colors.reset}`);
    console.log(`  ${colors.dim}4. Run the downloaded installer (just click "Next" through all steps)${colors.reset}`);
    console.log(`  ${colors.dim}5. Close this terminal and open a new one${colors.reset}`);
    console.log(`  ${colors.dim}6. Come back and run: ${colors.blue}npm run setup${colors.reset} again`);
  }
  console.log(`\n  ${colors.yellow}💡 Need help? Check out: docs/01-getting-started/github-setup.md${colors.reset}`);
}

// Show Supabase CLI installation instructions (beginner-friendly)
function showSupabaseCLIInstallInstructions() {
  const platform = getPlatform();
  
  console.log(`\n  ${colors.green}📚 How to Install Supabase CLI:${colors.reset}`);
  
  if (platform.isMac) {
    console.log(`  ${colors.green}Option 1: Using Homebrew (recommended)${colors.reset}`);
    console.log(`  ${colors.dim}1. Install Homebrew first (if you haven't):${colors.reset}`);
    console.log(`     ${colors.blue}/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"${colors.reset}`);
    console.log(`  ${colors.dim}2. Then run: ${colors.blue}brew install supabase/tap/supabase${colors.reset}`);
    console.log(`\n  ${colors.green}Option 2: Using npm (easier)${colors.reset}`);
    console.log(`  ${colors.dim}Just run: ${colors.blue}npm install -g supabase${colors.reset}`);
  } else {
    console.log(`  ${colors.dim}The easiest way is using npm:${colors.reset}`);
    console.log(`  ${colors.blue}npm install -g supabase${colors.reset}`);
    console.log(`\n  ${colors.dim}Or visit: ${colors.blue}https://supabase.com/docs/guides/cli${colors.reset} for other options`);
  }
  console.log(`\n  ${colors.dim}After installing, run: ${colors.blue}npm run setup${colors.reset} again`);
}

// Ensure Git is installed (beginner-friendly)
async function ensureGitInstalled() {
  if (checkGit()) {
    logSuccess('Git is already installed! ✓');
    return true;
  }

  console.log(`\n  ${colors.yellow}⚠ We noticed Git is not installed on your computer.${colors.reset}`);
  console.log(`  ${colors.dim}Git helps you save your work and track changes. It's like a backup system for your code!${colors.reset}`);
  
  const shouldInstall = await askQuestion('  Would you like us to try installing Git for you automatically?');
  
  if (shouldInstall) {
    const installed = await tryInstallGit();
    if (installed) {
      logSuccess('Git installed successfully! 🎉');
      return true;
    } else {
      console.log(`\n  ${colors.yellow}We couldn't install Git automatically, but don't worry!${colors.reset}`);
      showGitInstallInstructions();
      return false;
    }
  } else {
    console.log(`\n  ${colors.dim}No problem! You can install Git later.${colors.reset}`);
    showGitInstallInstructions();
    return false;
  }
}

// Ensure Supabase CLI is installed (beginner-friendly)
async function ensureSupabaseCLIInstalled() {
  if (checkSupabaseCLI()) {
    logSuccess('Supabase CLI is already installed! ✓');
    return true;
  }

  console.log(`\n  ${colors.yellow}⚠ We noticed Supabase CLI is not installed.${colors.reset}`);
  console.log(`  ${colors.dim}Supabase CLI helps you manage your database. You only need this if you're using Supabase.${colors.reset}`);
  
  const shouldInstall = await askQuestion('  Would you like us to try installing Supabase CLI for you automatically?');
  
  if (shouldInstall) {
    const installed = await tryInstallSupabaseCLI();
    if (installed) {
      logSuccess('Supabase CLI installed successfully! 🎉');
      return true;
    } else {
      console.log(`\n  ${colors.yellow}We couldn't install Supabase CLI automatically, but don't worry!${colors.reset}`);
      showSupabaseCLIInstallInstructions();
      return false;
    }
  } else {
    console.log(`\n  ${colors.dim}No problem! You can install Supabase CLI later if you need it.${colors.reset}`);
    showSupabaseCLIInstallInstructions();
    return false;
  }
}

// Check if Git is initialized
function checkGitSetup() {
  if (!checkGit()) {
    return { initialized: false, hasRemote: false, gitInstalled: false };
  }

  const gitDir = path.join(process.cwd(), '.git');
  if (!fs.existsSync(gitDir)) {
    return { initialized: false, hasRemote: false, gitInstalled: true };
  }

  const remoteResult = execCommand('git remote -v', { silent: true });
  const hasRemote = remoteResult.success && remoteResult.output.trim().length > 0;
  
  return { initialized: true, hasRemote, gitInstalled: true };
}

// Show GitHub setup instructions (beginner-friendly)
async function showGitHubSetupInstructions() {
  logStep('3', 'Setting up GitHub (to save your work)');
  
  console.log(`\n  ${colors.dim}💡 GitHub is like a cloud backup for your code. It saves your work online so you never lose it!${colors.reset}`);
  
  const gitInstalled = await ensureGitInstalled();
  if (!gitInstalled) {
    logWarning('We need Git to connect to GitHub');
    console.log(`  ${colors.dim}Please install Git (see instructions above) and run ${colors.blue}npm run setup${colors.reset} again`);
    return;
  }
  
  const gitStatus = checkGitSetup();
  
  if (!gitStatus.initialized) {
    logWarning('Your project is not set up to save to GitHub yet');
    console.log(`\n  ${colors.green}Here's how to set it up (it's easy!):${colors.reset}`);
    console.log(`  ${colors.dim}1. First, create a free account on GitHub: ${colors.blue}https://github.com/signup${colors.reset}`);
    console.log(`  ${colors.dim}2. Create a new repository (click the "+" button, then "New repository")${colors.reset}`);
    console.log(`  ${colors.dim}3. Don't check any boxes - just give it a name and click "Create repository"${colors.reset}`);
    console.log(`  ${colors.dim}4. Then follow the step-by-step guide: ${colors.blue}docs/01-getting-started/github-setup.md${colors.reset}`);
    console.log(`\n  ${colors.yellow}💡 Don't worry - the guide will walk you through everything!${colors.reset}`);
    return;
  }

  if (!gitStatus.hasRemote) {
    logWarning('Your project is not connected to GitHub yet');
    console.log(`\n  ${colors.green}Almost there! Just connect it to GitHub:${colors.reset}`);
    console.log(`  ${colors.dim}1. Create a repository on GitHub (if you haven't already): ${colors.blue}https://github.com/new${colors.reset}`);
    console.log(`  ${colors.dim}2. Copy the repository URL from GitHub${colors.reset}`);
    console.log(`  ${colors.dim}3. Run this command (replace with your URL):${colors.reset}`);
    console.log(`     ${colors.blue}git remote add origin YOUR_REPOSITORY_URL${colors.reset}`);
    console.log(`  ${colors.dim}4. Then push your code: ${colors.blue}git push -u origin main${colors.reset}`);
    console.log(`\n  ${colors.yellow}💡 Need help? See: ${colors.blue}docs/01-getting-started/github-setup.md${colors.reset}`);
    return;
  }

  logSuccess('Perfect! Your project is connected to GitHub! 🎉');
  console.log(`  ${colors.dim}Your code is being saved online. Remember to save your changes regularly!${colors.reset}`);
  console.log(`  ${colors.dim}💡 Tip: After making changes, run: ${colors.blue}git add . && git commit -m "Your message" && git push${colors.reset}`);
}

// Setup Supabase database migrations (beginner-friendly)
async function setupSupabaseMigrations(env) {
  logStep('2', 'Setting up your database');

  if (!checkSupabase(env)) {
    console.log(`\n  ${colors.dim}💡 You're not using Supabase for this project, so we'll skip database setup.${colors.reset}`);
    console.log(`  ${colors.dim}If you want to use Supabase later, add these to your .env.local file:${colors.reset}`);
    console.log(`  ${colors.dim}  • NEXT_PUBLIC_SUPABASE_URL${colors.reset}`);
    console.log(`  ${colors.dim}  • NEXT_PUBLIC_SUPABASE_ANON_KEY${colors.reset}`);
    return false;
  }

  console.log(`\n  ${colors.green}Great! You're using Supabase. Let's set up your database.${colors.reset}`);
  console.log(`  ${colors.dim}This will create the tables your project needs.${colors.reset}`);

  const cliInstalled = await ensureSupabaseCLIInstalled();
  if (!cliInstalled) {
    logWarning('We need Supabase CLI to set up your database');
    console.log(`  ${colors.dim}Please install Supabase CLI (see instructions above) and run ${colors.blue}npm run setup${colors.reset} again`);
    return false;
  }

  const supabaseDir = path.join(process.cwd(), 'supabase');
  const schemaPath = path.join(supabaseDir, 'blog-schema.sql');
  const migrationsDir = path.join(supabaseDir, 'migrations');

  // Check if blog schema exists
  if (!fs.existsSync(schemaPath)) {
    logWarning('Blog database file not found');
    console.log(`  ${colors.dim}Don't worry - this is optional. If you want to add a blog later, the file should be at: supabase/blog-schema.sql${colors.reset}`);
    return false;
  }

  // Ensure migrations directory exists
  if (!fs.existsSync(migrationsDir)) {
    fs.mkdirSync(migrationsDir, { recursive: true });
  }

  // Create migration file from blog-schema.sql if it doesn't exist
  const migrationFile = path.join(migrationsDir, '20240101000000_blog_schema.sql');
  if (!fs.existsSync(migrationFile)) {
    logInfo('Preparing database setup files...');
    const schemaContent = fs.readFileSync(schemaPath, 'utf-8');
    fs.writeFileSync(migrationFile, schemaContent);
    logSuccess('Database files ready');
  }

  // Check if Supabase project is linked
  logInfo('Checking connection to your Supabase project...');
  const linkCheck = execCommand('supabase projects list', { silent: true, cwd: process.cwd() });
  if (!linkCheck.success) {
    logWarning('Your project is not connected to Supabase yet');
    console.log(`\n  ${colors.green}Here's how to connect it:${colors.reset}`);
    console.log(`  ${colors.dim}1. Go to your Supabase dashboard: ${colors.blue}https://supabase.com/dashboard${colors.reset}`);
    console.log(`  ${colors.dim}2. Click on your project${colors.reset}`);
    console.log(`  ${colors.dim}3. Look for "Project Reference ID" (it's in your project settings)${colors.reset}`);
    console.log(`  ${colors.dim}4. Copy that ID and run this command:${colors.reset}`);
    console.log(`     ${colors.blue}supabase link --project-ref YOUR_PROJECT_ID${colors.reset}`);
    console.log(`  ${colors.dim}5. Then run ${colors.blue}npm run setup${colors.reset} again`);
    return false;
  }

  // Push migrations to remote database
  logInfo('Setting up your database tables...');
  logInfo('This might take a moment. Please wait...');
  const pushResult = execCommand('supabase db push', { cwd: process.cwd() });
  
  if (!pushResult.success) {
    logError('We couldn\'t set up your database automatically');
    console.log(`\n  ${colors.yellow}Don't worry! You can set it up manually:${colors.reset}`);
    console.log(`  ${colors.dim}1. Make sure you're connected: ${colors.blue}supabase link --project-ref YOUR_PROJECT_ID${colors.reset}`);
    console.log(`  ${colors.dim}2. Then run: ${colors.blue}supabase db push${colors.reset}`);
    return false;
  }

  logSuccess('Your database is all set up! 🎉');
  console.log(`  ${colors.dim}Your tables have been created and are ready to use.${colors.reset}`);
  return true;
}


// Validate environment (beginner-friendly)
function validateEnvironment(env) {
  logStep('1', 'Checking your project configuration');

  const checks = {
    supabase: checkSupabase(env),
    stripe: checkStripe(env),
  };

  console.log(`\n  ${colors.dim}Let's see what services you're using...${colors.reset}`);

  if (checks.supabase) {
    logSuccess('✓ Supabase is set up (you\'re using a database)');
  } else {
    console.log(`  ${colors.dim}○ Supabase is not set up (that's okay - you might not need it!)${colors.reset}`);
    console.log(`  ${colors.dim}  If you want to use it later, add these to your .env.local file:${colors.reset}`);
    console.log(`  ${colors.dim}    • NEXT_PUBLIC_SUPABASE_URL${colors.reset}`);
    console.log(`  ${colors.dim}    • NEXT_PUBLIC_SUPABASE_ANON_KEY${colors.reset}`);
  }

  if (checks.stripe) {
    logSuccess('✓ Stripe is set up (you can accept payments)');
    console.log(`  ${colors.dim}💡 Need help setting up payments? Visit: /getting-started${colors.reset}`);
  } else {
    console.log(`  ${colors.dim}○ Stripe is not set up (that's okay - you might not need payments!)${colors.reset}`);
    console.log(`  ${colors.dim}  If you want to accept payments later, see: /getting-started${colors.reset}`);
  }

  return checks;
}

// Main setup function (beginner-friendly)
async function main() {
  console.log('\n');
  log('╔════════════════════════════════════════════╗', 'blue');
  log('║   Welcome to Your Project Setup! 🚀       ║', 'blue');
  log('╚════════════════════════════════════════════╝', 'blue');
  console.log('\n');
  console.log(`  ${colors.dim}Don't worry if this seems complicated - we'll guide you through everything!${colors.reset}`);
  console.log(`  ${colors.dim}If you get stuck, just ask the AI assistant in Cursor for help.${colors.reset}`);

  const env = loadEnv();
  const checks = validateEnvironment(env);

  // Setup Supabase database migrations
  await setupSupabaseMigrations(env);

  // Check GitHub setup
  await showGitHubSetupInstructions();

  // Final summary
  console.log('\n');
  log('╔════════════════════════════════════════════╗', 'green');
  log('║   Setup Complete! 🎉                      ║', 'green');
  log('╚════════════════════════════════════════════╝', 'green');
  console.log('\n');

  console.log(`  ${colors.green}Great job! Your project is ready to go!${colors.reset}`);
  console.log(`\n  ${colors.green}What's next?${colors.reset}`);
  console.log(`  ${colors.dim}1. Start building: ${colors.blue}npm run dev${colors.reset}`);
  console.log(`  ${colors.dim}2. Open your browser: ${colors.blue}http://localhost:3000${colors.reset}`);
  console.log(`  ${colors.dim}3. Get help from AI: Visit ${colors.blue}/getting-started${colors.reset}`);
  console.log(`  ${colors.dim}4. Save your work: Set up GitHub (see instructions above)${colors.reset}`);
  console.log(`\n  ${colors.yellow}💡 Remember: The AI assistant in Cursor is here to help you!${colors.reset}`);
  console.log(`  ${colors.dim}   Just ask it questions or tell it what you want to build.${colors.reset}`);

  if (checks.stripe) {
    console.log(`\n  ${colors.yellow}💳 Payment Setup:${colors.reset}`);
    console.log(`  ${colors.dim}  Visit ${colors.blue}/getting-started${colors.reset} for step-by-step instructions on setting up payments.`);
    console.log(`  ${colors.dim}  The AI assistant can help you create products and configure everything!${colors.reset}\n`);
  }
}

// Run the setup
main().catch(error => {
  logError(`Setup failed: ${error.message}`);
  process.exit(1);
});

