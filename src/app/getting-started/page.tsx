'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowRight, 
  CheckCircle2, 
  Copy, 
  Check,
  Sparkles, 
  Code2, 
  Palette,
  Database,
  Mail,
  CreditCard,
  BarChart3,
  BookOpen,
  FileCode,
  FolderTree,
  Lightbulb,
  Zap,
  Terminal,
  Rocket,
  Globe
} from 'lucide-react';
import kitConfig from '../../../kit.config.json';

const prompts = [
  {
    title: 'Create an About page',
    prompt: `Create a new page at /about that includes:
- A hero section with a headline "About Us" and a brief company description
- A team members grid showing 4 team members with their photo placeholder, name, role, and a short bio
- A company values section with 3 values, each with an icon, title, and description
- Use the existing Card, Badge, and other UI components from @/components/ui
- Include proper metadata export for SEO (title and description)
- Make it responsive for mobile and desktop`,
    category: 'Pages',
    difficulty: 'Beginner',
  },
  {
    title: 'Add newsletter signup',
    prompt: `Add a newsletter signup form to the footer component at src/components/shared/footer.tsx:
- Add an email input field with proper placeholder text
- Add a "Subscribe" button that shows loading state when clicked
- Validate the email with Zod (must be a valid email format)
- Show a success message after "submission" (just log to console for now)
- Show an error message if validation fails
- Use the Input, Button, and existing UI components
- Make the form accessible with proper labels`,
    category: 'Forms',
    difficulty: 'Beginner',
  },
  {
    title: 'Build a pricing comparison table',
    prompt: `Create a pricing comparison feature table at the bottom of the pricing page:
- Show a comparison table with features in rows and plans in columns
- Include checkmarks for included features, X marks for excluded
- Make the "Pro" column highlighted as recommended
- Add tooltips explaining each feature when hovering on the feature name
- Use the existing Table component from @/components/ui/table
- Make it responsive (horizontal scroll on mobile)
- Add smooth hover effects on rows`,
    category: 'Components',
    difficulty: 'Intermediate',
  },
  {
    title: 'Connect contact form to API',
    prompt: `Wire up the contact form at /contact to submit data to the /api/contact endpoint:
- The API already exists and accepts { firstName, lastName, email, message }
- Add a loading spinner while the form is submitting
- Display the success message from the API response
- Display validation errors next to the relevant fields
- Clear the form after successful submission
- Prevent double-submission while loading
- Use the existing form components and Zod for client-side validation`,
    category: 'Integration',
    difficulty: 'Intermediate',
  },
  {
    title: 'Create a user settings page',
    prompt: `Create a new page at /settings for user account settings:
- Include sections for: Profile (name, email, avatar), Preferences (theme toggle, notifications), Account (change password, delete account)
- Use Tabs component to organize the sections
- Each section should be in a Card with appropriate form inputs
- Add form validation with Zod schemas
- Include a "Save Changes" button per section with loading states
- Add a confirmation dialog before "Delete Account" action
- Make it work without a backend (just log the data)
- Include SEO metadata`,
    category: 'Pages',
    difficulty: 'Intermediate',
  },
  {
    title: 'Add Stripe checkout button',
    prompt: `Add a working checkout flow to the Pro plan on the pricing page:
- When the "Start Free Trial" button is clicked, call /api/stripe/checkout with the price ID
- Show a loading spinner on the button while processing
- Redirect to the Stripe checkout URL returned from the API
- Handle errors gracefully with a toast notification
- Use the existing Button component with loading state
- Note: The /api/stripe/checkout endpoint is already set up and expects { priceId }
- For testing, you can use price_id "price_test_123"`,
    category: 'Payments',
    difficulty: 'Intermediate',
  },
  {
    title: 'Fetch blog posts from API',
    prompt: `Update the blog page at /blog to fetch posts from the /api/blog endpoint instead of using static data:
- Create a server component that fetches from /api/blog with proper error handling
- Add a loading skeleton while posts are being fetched
- Handle empty state (no posts found)
- Handle error state (API failed)
- Keep the existing featured posts section and category filtering
- Ensure the page still has proper SEO metadata
- Use React Suspense for the loading state`,
    category: 'Database',
    difficulty: 'Advanced',
  },
  {
    title: 'Create an admin dashboard',
    prompt: `Create an admin dashboard at /admin/dashboard with:
- A stats overview showing: Total Users, Revenue This Month, Active Subscriptions, New Signups
- Each stat in a Card with an icon, value, and trend indicator (up/down %)
- A recent activity feed showing the last 10 user actions
- A simple bar chart showing signups over the last 7 days (use mock data)
- Add a sidebar navigation with links to: Dashboard, Users, Content, Settings
- Protect the page (add a simple check, can be a TODO comment for actual auth)
- Make it responsive with the sidebar collapsing on mobile`,
    category: 'Pages',
    difficulty: 'Advanced',
  },
];

const promptTips = [
  {
    title: 'Be Specific',
    description: 'Instead of "add a form", say "add a contact form with name, email, message fields and Zod validation"',
    icon: Zap,
  },
  {
    title: 'Mention Components',
    description: 'Reference existing components like "use the Card and Button components from @/components/ui"',
    icon: Code2,
  },
  {
    title: 'Include States',
    description: 'Always mention loading, error, success, and empty states for better UX',
    icon: Sparkles,
  },
  {
    title: 'Reference Files',
    description: 'Tell the AI which files to edit: "update src/app/contact/page.tsx"',
    icon: FileCode,
  },
];

const integrationDocs: Record<string, { icon: React.ElementType; docs: string; description: string }> = {
  supabase: { 
    icon: Database, 
    docs: 'https://supabase.com/docs',
    description: 'Database, auth, and storage'
  },
  stripe: { 
    icon: CreditCard, 
    docs: 'https://stripe.com/docs',
    description: 'Payments and subscriptions'
  },
  resend: { 
    icon: Mail, 
    docs: 'https://resend.com/docs',
    description: 'Transactional emails'
  },
  posthog: { 
    icon: BarChart3, 
    docs: 'https://posthog.com/docs',
    description: 'Analytics and feature flags'
  },
};

const mcpServerDocs: Record<string, { icon: React.ElementType; docs: string; description: string }> = {
  figma: {
    icon: Sparkles,
    docs: 'docs/05-reference/plugins/mcp-servers.md',
    description: 'Design-to-code superpowers'
  },
  stripe: {
    icon: CreditCard,
    docs: 'docs/05-reference/plugins/mcp-servers.md',
    description: 'Payment operations via AI'
  },
  supabase: {
    icon: Database,
    docs: 'docs/05-reference/plugins/mcp-servers.md',
    description: 'Database management via AI'
  },
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-2 shrink-0">
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Copied!' : 'Copy'}
    </Button>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
    'Beginner': 'secondary',
    'Intermediate': 'default',
    'Advanced': 'outline',
  };
  return <Badge variant={variants[difficulty] || 'secondary'}>{difficulty}</Badge>;
}

export default function GettingStartedPage() {
  const integrations = kitConfig.integrations as Record<string, boolean>;
  const enabledIntegrations = Object.entries(integrations)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  const mcpServers = (kitConfig.mcpServers || {}) as Record<string, boolean>;
  const enabledMcpServers = Object.entries(mcpServers)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  const mcpPrompts = [];
  if (mcpServers.figma) {
    mcpPrompts.push({
      title: 'Implement a Figma design (use /implement-figma-design command)',
      prompt: `Use the /implement-figma-design command for the best experience!

Or manually:
I have a Figma design I want to implement: [PASTE FIGMA LINK HERE]

Please:
1. Fetch the design from Figma using the Figma MCP server
2. Extract the colors, spacing, typography, and component structure
3. Create a React component that matches the design exactly
4. Use the design tokens (colors, spacing) from the Figma file
5. Make it responsive and accessible
6. After building, ask me to verify with screenshots to ensure it matches

If you need authentication, I'll connect when prompted.`,
      category: 'MCP - Figma',
      difficulty: 'Beginner',
    });
  }
  if (mcpServers.stripe) {
    mcpPrompts.push({
      title: 'Create a Stripe payment link',
      prompt: `I need to work with Stripe payments. Please use the Stripe MCP server to:

[CHOOSE ONE OR MORE]
- Create a payment link for $[AMOUNT]
- Check the status of subscription [SUBSCRIPTION_ID]
- List recent failed payments
- Create a new product called "[PRODUCT_NAME]" with price $[AMOUNT]/month
- Show me all active subscriptions

If you need authentication, I'll connect when prompted.`,
      category: 'MCP - Stripe',
      difficulty: 'Beginner',
    });
  }
  if (mcpServers.supabase) {
    mcpPrompts.push({
      title: 'Manage Supabase database',
      prompt: `I need to work with my Supabase database. Please use the Supabase MCP server to:

[CHOOSE ONE OR MORE]
- Create a table called "[TABLE_NAME]" with columns: [COLUMN_1], [COLUMN_2], [COLUMN_3]
- Show me the current database schema
- Run this query: [YOUR SQL QUERY]
- Add a column "[COLUMN_NAME]" of type [TYPE] to the "[TABLE_NAME]" table
- Find all records in "[TABLE_NAME]" where [CONDITION]

If you need authentication, I'll connect when prompted.`,
      category: 'MCP - Supabase',
      difficulty: 'Beginner',
    });
  }

  const allPrompts = [...prompts, ...mcpPrompts];

  return (
    <>
      <Header />

      <div className="container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4">
              <Sparkles className="h-3 w-3 mr-1" />
              Getting Started
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter mb-4">
              Welcome to {kitConfig.brand.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              Your project is ready. Here is everything you need to start building.
            </p>
          </div>

          <Card className="mb-8 border-primary/50 bg-primary/5">
            <CardContent className="py-6">
              <div className="flex items-start gap-4">
                <Lightbulb className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Quick Start</h3>
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p>1. <strong>Onboard the AI:</strong> In Cursor, type <code className="bg-background px-1 rounded">/bootstrap</code> in chat. In Claude Code, rules load automatically when you start a session.</p>
                    <p>2. <strong>Create your project plan:</strong> Use <code className="bg-background px-1 rounded">/project-plan</code> in Cursor chat, or ask Claude Code to follow the project-plan workflow. Both tools support guided questions about vision, features, and design.</p>
                    <p>3. <strong>Build features:</strong> Use <code className="bg-background px-1 rounded">/add-page</code>, <code className="bg-background px-1 rounded">/new-feature</code>, or <code className="bg-background px-1 rounded">/implement-figma-design</code> to build specific features</p>
                    <p>4. Review and apply the generated code</p>
                    <p>5. Commit and push your changes regularly!</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-4 mb-12">
            {[
              { step: 1, title: 'Bootstrap', desc: '/bootstrap', icon: Code2 },
              { step: 2, title: 'Plan', desc: '/project-plan', icon: Sparkles },
              { step: 3, title: 'Build', desc: 'Use AI commands', icon: Palette },
              { step: 4, title: 'Deploy', desc: 'Ship to production', icon: ArrowRight },
            ].map((item) => (
              <Card key={item.step} className="text-center">
                <CardContent className="pt-6">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="prompts" className="space-y-8">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="prompts" className="gap-2">
                <Sparkles className="h-4 w-4" />
                AI Prompts
              </TabsTrigger>
              <TabsTrigger value="commands" className="gap-2">
                <Terminal className="h-4 w-4" />
                Slash Commands
              </TabsTrigger>
              <TabsTrigger value="tips" className="gap-2">
                <Lightbulb className="h-4 w-4" />
                Prompt Tips
              </TabsTrigger>
              <TabsTrigger value="structure" className="gap-2">
                <FolderTree className="h-4 w-4" />
                Structure
              </TabsTrigger>
              <TabsTrigger value="integrations" className="gap-2">
                <Code2 className="h-4 w-4" />
                Integrations
              </TabsTrigger>
              <TabsTrigger value="deploy" className="gap-2">
                <Rocket className="h-4 w-4" />
                Deploy
              </TabsTrigger>
            </TabsList>

            <TabsContent value="prompts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Ready-to-Use AI Prompts
                  </CardTitle>
                  <CardDescription>
                    These prompts are designed to work perfectly with your project. Copy and paste them into Cursor or Claude Code.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {allPrompts.map((prompt, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{prompt.category}</Badge>
                          <DifficultyBadge difficulty={prompt.difficulty} />
                          <h4 className="font-medium">{prompt.title}</h4>
                        </div>
                        <CopyButton text={prompt.prompt} />
                      </div>
                      <pre className="text-sm text-muted-foreground bg-muted p-3 rounded-md whitespace-pre-wrap font-mono">
                        {prompt.prompt}
                      </pre>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="commands" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-primary" />
                    Slash Commands
                  </CardTitle>
                  <CardDescription>
                    Use these commands in Cursor chat or reference them in Claude Code. They make working with AI easier and more reliable.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4 text-lg">AI Compliance Commands</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      These commands help ensure the AI follows your project's rules and understands the codebase.
                    </p>
                    <div className="grid gap-3">
                      {[
                        { command: '/bootstrap', desc: 'First time opening the project - AI reads all docs and rules', category: 'Compliance' },
                        { command: '/start-session', desc: 'Beginning of each coding session - quick rule confirmation', category: 'Compliance' },
                        { command: '/check-rules', desc: 'If AI seems to be ignoring project standards - reset understanding', category: 'Compliance' },
                        { command: '/preflight', desc: 'Before starting a complex task - run compliance checklist', category: 'Compliance' },
                      ].map((cmd) => (
                        <div key={cmd.command} className="border rounded-lg p-4 flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <code className="text-sm font-mono font-semibold text-primary">{cmd.command}</code>
                              <Badge variant="outline" className="text-xs">{cmd.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{cmd.desc}</p>
                            <p className="text-xs text-muted-foreground mt-1 italic">💡 In Cursor, type <code className="bg-background px-1 rounded">/</code> in chat. In Claude Code, reference the command name directly.</p>
                          </div>
                          <CopyButton text={cmd.command} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-4 text-lg">Interactive Commands</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      These commands guide you through common tasks with interactive questions.
                    </p>
                    <div className="grid gap-3">
                      {[
                        { command: '/project-plan', desc: 'Create a comprehensive project plan and optionally build it - guided questions about vision, features, design (supports Figma with screenshot verification)', category: 'Planning' },
                        { command: '/implement-figma-design', desc: 'Implement a Figma design step-by-step - extract design, plan content, build components, verify with screenshots', category: 'Design' },
                        { command: '/add-form', desc: 'Create a form with proper validation - guided questions', category: 'Interactive' },
                        { command: '/add-page', desc: 'Create a new page with SEO and responsiveness - guided questions', category: 'Interactive' },
                        { command: '/new-feature', desc: 'Plan and build a new feature - proper requirements gathering', category: 'Interactive' },
                        { command: '/fix-bug', desc: 'Debug issues systematically - structured information gathering', category: 'Interactive' },
                        { command: '/connect-api', desc: 'Integrate with external APIs - step-by-step setup', category: 'Interactive' },
                        { command: '/improve-ui', desc: 'Enhance existing components - design system improvements', category: 'Interactive' },
                        { command: '/refactor', desc: 'Clean up code safely - organized improvements', category: 'Interactive' },
                        { command: '/explain-code', desc: 'Understand unfamiliar code - plain English explanations', category: 'Interactive' },
                        { command: '/deploy-prep', desc: 'Prepare for deployment - comprehensive checklist', category: 'Interactive' },
                      ].map((cmd) => (
                        <div key={cmd.command} className="border rounded-lg p-4 flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <code className="text-sm font-mono font-semibold text-primary">{cmd.command}</code>
                              <Badge variant="outline" className="text-xs">{cmd.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{cmd.desc}</p>
                            <p className="text-xs text-muted-foreground mt-1 italic">💡 In Cursor, type <code className="bg-background px-1 rounded">/</code> in chat. In Claude Code, reference the command name directly.</p>
                          </div>
                          <CopyButton text={cmd.command} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Card className="border-primary/50 bg-primary/5">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Lightbulb className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h4 className="font-semibold mb-2">How to Use Slash Commands</h4>
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">In Cursor:</p>
                              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                                <li>Open Cursor Chat (Cmd+L or Ctrl+L)</li>
                                <li>Type <code className="bg-background px-1 rounded">/</code> to see all available commands</li>
                                <li>Select a command from the palette or type its full name</li>
                                <li>Follow the prompts and answer questions</li>
                              </ol>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">In Claude Code:</p>
                              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                                <li>Open your terminal in the project directory</li>
                                <li>Run <code className="bg-background px-1 rounded">claude</code> to start a session</li>
                                <li>Ask Claude to follow the command workflow (e.g., &quot;Run the bootstrap workflow&quot;)</li>
                                <li>Claude Code reads your CLAUDE.md rules automatically</li>
                              </ol>
                            </div>
                          </div>
                          <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                            <p className="text-sm font-medium text-amber-800 dark:text-amber-200 mb-1">⚠️ Cursor Tip:</p>
                            <p className="text-sm text-amber-700 dark:text-amber-300">
                              <strong>Don&apos;t copy-paste commands in Cursor.</strong> Type <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">/</code> first, then select from the palette or type the command name.
                            </p>
                          </div>
                          <p className="text-sm text-muted-foreground mt-4">
                            <strong>Pro tip:</strong> In Cursor, start each session with <code className="bg-background px-1 rounded">/start-session</code>. In Claude Code, project rules from CLAUDE.md load automatically.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tips" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>How to Write Better Prompts</CardTitle>
                  <CardDescription>
                    Get better results from AI by following these patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {promptTips.map((tip) => {
                      const Icon = tip.icon;
                      return (
                        <div key={tip.title} className="border rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <h4 className="font-medium">{tip.title}</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{tip.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Example: Good vs Bad Prompts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border border-destructive/50 bg-destructive/5 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="destructive">Bad</Badge>
                      <span className="font-medium">Too vague</span>
                    </div>
                    <p className="text-sm font-mono text-muted-foreground">Make a dashboard</p>
                  </div>
                  <div className="border border-primary/50 bg-primary/5 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge>Good</Badge>
                      <span className="font-medium">Specific and detailed</span>
                    </div>
                    <p className="text-sm font-mono text-muted-foreground">
                      Create a user dashboard at /dashboard showing: subscription status (Free/Pro badge), 
                      usage stats in 3 metric cards, recent activity list (last 5 items), and an upgrade CTA button. 
                      Use existing Card components and handle loading/error states.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="structure" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Structure</CardTitle>
                  <CardDescription>Key folders and files in your project</CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="text-sm bg-muted p-4 rounded-lg overflow-x-auto">
{`src/
├── app/                    # Next.js pages and API routes
│   ├── api/               # Backend API endpoints
│   │   ├── blog/          # Blog API (GET posts)
│   │   ├── contact/       # Contact form API
│   │   └── stripe/        # Stripe checkout API
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── pricing/           # Pricing page
│   └── layout.tsx         # Root layout with header/footer
├── components/
│   ├── ui/                # shadcn/ui components (Button, Card, etc.)
│   └── shared/            # Header, Footer, and shared components
├── lib/                   # Utilities, API clients
├── repositories/          # Database queries (if Supabase)
├── services/              # Business logic layer
└── config/                # Configuration files

supabase/                  # Database schema SQL
scripts/                   # Setup and utility scripts
docs/                      # Documentation (AI reads this!)
.cursor/rules/             # AI coding rules`}
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Important Files</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { file: 'kit.config.json', desc: 'Your project settings (brand, colors, enabled features)' },
                    { file: '.env.local', desc: 'API keys and secrets (never commit this!)' },
                    { file: 'src/app/globals.css', desc: 'Design tokens and theme colors' },
                    { file: 'supabase/blog-schema.sql', desc: 'Database schema for blog' },
                  ].map((item) => (
                    <div key={item.file} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <FileCode className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium font-mono text-sm">{item.file}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Integrations</CardTitle>
                  <CardDescription>
                    {enabledIntegrations.length > 0 
                      ? 'These integrations are configured in your project'
                      : 'No integrations selected. You can add them later!'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {enabledIntegrations.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {enabledIntegrations.map((key) => {
                        const info = integrationDocs[key];
                        if (!info) return null;
                        const Icon = info.icon;
                        return (
                          <div key={key} className="border rounded-lg p-4 flex items-start gap-4">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium capitalize">{key}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{info.description}</p>
                              <a 
                                href={info.docs} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline"
                              >
                                View Documentation →
                              </a>
                            </div>
                            <Badge variant="outline" className="shrink-0">Enabled</Badge>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      To add integrations, regenerate the project with the wizard or manually add the required packages and configuration.
                    </p>
                  )}

                  {enabledIntegrations.includes('stripe') && (
                    <Card className="mt-6 border-primary/50 bg-primary/5">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-primary" />
                          Stripe Setup Guide
                        </CardTitle>
                        <CardDescription>
                          Follow these steps to set up Stripe payments in your project
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Step 1: Get Your API Keys</h4>
                            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                              <li>Go to <a href="https://dashboard.stripe.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Stripe Dashboard</a></li>
                              <li>Navigate to Developers → API keys</li>
                              <li>Copy your <code className="bg-background px-1 rounded">Publishable key</code> and <code className="bg-background px-1 rounded">Secret key</code></li>
                              <li>Add them to your <code className="bg-background px-1 rounded">.env.local</code> file</li>
                            </ol>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Step 2: Create Products and Prices</h4>
                            <p className="text-sm text-muted-foreground mb-3">
                              Use this AI prompt to create your Stripe products:
                            </p>
                            <div className="bg-background border rounded-lg p-4 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">AI Prompt:</span>
                                <CopyButton text={`Create Stripe products and prices for my pricing page. I need:
- A "Starter" plan: Free, monthly subscription
- A "Pro" plan: $29/month, monthly subscription
- A "Enterprise" plan: $99/month, monthly subscription

After creating the products:
1. Show me the price IDs (like price_xxx)
2. Update the pricing page at src/app/pricing/page.tsx with these price IDs
3. Add the price IDs to .env.local as STRIPE_STARTER_PRICE_ID, STRIPE_PRO_PRICE_ID, STRIPE_ENTERPRISE_PRICE_ID`} />
                              </div>
                              <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
{`Create Stripe products and prices for my pricing page. I need:
- A "Starter" plan: Free, monthly subscription
- A "Pro" plan: $29/month, monthly subscription
- A "Enterprise" plan: $99/month, monthly subscription

After creating the products:
1. Show me the price IDs (like price_xxx)
2. Update the pricing page at src/app/pricing/page.tsx with these price IDs
3. Add the price IDs to .env.local as STRIPE_STARTER_PRICE_ID, STRIPE_PRO_PRICE_ID, STRIPE_ENTERPRISE_PRICE_ID`}
                              </pre>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Step 3: Set Up Webhooks</h4>
                            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                              <li>In Stripe Dashboard, go to Developers → Webhooks</li>
                              <li>Click "Add endpoint"</li>
                              <li>Endpoint URL: <code className="bg-background px-1 rounded">https://your-domain.com/api/webhooks/stripe</code></li>
                              <li>Select events: <code className="bg-background px-1 rounded">checkout.session.completed</code>, <code className="bg-background px-1 rounded">customer.subscription.updated</code>, <code className="bg-background px-1 rounded">customer.subscription.deleted</code></li>
                              <li>Copy the webhook signing secret</li>
                              <li>Add <code className="bg-background px-1 rounded">STRIPE_WEBHOOK_SECRET=whsec_...</code> to <code className="bg-background px-1 rounded">.env.local</code></li>
                            </ol>
                            <p className="text-sm text-muted-foreground mt-3">
                              <strong>For local development:</strong> Use Stripe CLI to forward webhooks:
                            </p>
                            <div className="bg-background border rounded-lg p-3 mt-2">
                              <code className="text-xs">stripe listen --forward-to localhost:3000/api/webhooks/stripe</code>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Step 4: Environment Variables</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              Make sure your <code className="bg-background px-1 rounded">.env.local</code> includes:
                            </p>
                            <div className="bg-background border rounded-lg p-3">
                              <pre className="text-xs font-mono whitespace-pre-wrap">
{`STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_ENTERPRISE_PRICE_ID=price_...`}
                              </pre>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Step 5: Test Your Integration</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              Use Stripe test cards to verify everything works:
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                              <li>Success: <code className="bg-background px-1 rounded">4242 4242 4242 4242</code></li>
                              <li>Decline: <code className="bg-background px-1 rounded">4000 0000 0000 0002</code></li>
                              <li>Use any future expiry date and any CVC</li>
                            </ul>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <p className="text-sm text-muted-foreground">
                            <strong>Need help?</strong> Ask the AI assistant to help you set up Stripe. It can create products, configure webhooks, and update your code automatically.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {enabledMcpServers.length > 0 && (
                    <Card className="mt-6 border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-purple-500" />
                          AI Tools (MCP Servers)
                        </CardTitle>
                        <CardDescription>
                          These MCP servers give your AI assistant superpowers to directly interact with external tools
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                          {enabledMcpServers.map((key) => {
                            const info = mcpServerDocs[key];
                            if (!info) return null;
                            const Icon = info.icon;
                            return (
                              <div key={key} className="border rounded-lg p-4 flex items-start gap-4">
                                <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center shrink-0">
                                  <Icon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-medium capitalize">{key}</h4>
                                  <p className="text-sm text-muted-foreground mb-2">{info.description}</p>
                                  <a 
                                    href={info.docs} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-sm text-primary hover:underline"
                                  >
                                    View Documentation →
                                  </a>
                                </div>
                                <Badge variant="outline" className="shrink-0 border-purple-300 dark:border-purple-700">MCP</Badge>
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-4 p-3 bg-background rounded-lg border">
                          <p className="text-sm text-muted-foreground">
                            <strong>How to use:</strong> Copy one of the MCP prompts from the &quot;AI Prompts&quot; tab above and paste it into Cursor or Claude Code.
                            The AI will automatically use the MCP server to complete the task!
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {enabledIntegrations.length > 0 && (
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2">Environment Variables</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Make sure your API keys are set in <code className="bg-background px-1 py-0.5 rounded">.env.local</code>
                      </p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/getting-started#structure">
                          View Project Structure
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Documentation</CardTitle>
                  <CardDescription>
                    Guides to help you build and customize your project
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {[
                      { title: 'GitHub Setup', path: 'docs/01-getting-started/github-setup.md', desc: 'Connect your project to GitHub' },
                      { title: 'Project Structure', path: 'docs/01-getting-started/project-structure.md', desc: 'Understand the codebase' },
                      { title: 'Adding Features', path: 'docs/02-building/adding-features.md', desc: 'Build new functionality' },
                      { title: 'Adding Pages', path: 'docs/02-building/adding-pages.md', desc: 'Create new routes' },
                      { title: 'Components', path: 'docs/05-reference/components.md', desc: 'UI component reference' },
                      { title: 'Deployment', path: 'docs/04-deployment/deployment-overview.md', desc: 'Deploy to production' },
                    ].map((doc) => (
                      <div key={doc.path} className="flex items-center justify-between border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div>
                          <h4 className="font-medium">{doc.title}</h4>
                          <p className="text-sm text-muted-foreground">{doc.desc}</p>
                        </div>
                        <code className="text-xs text-muted-foreground hidden sm:block">{doc.path}</code>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="deploy" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Deploy Your Website
                  </CardTitle>
                  <CardDescription>
                    Make your website live on the internet so others can visit it.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Before You Deploy</h4>
                    <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1 list-disc list-inside">
                      <li>Your project is connected to GitHub (for Vercel) or ready to push</li>
                      <li>All environment variables are set up in your project</li>
                      <li>You've tested your website locally and it works</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <Card className="border-primary/20">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Rocket className="h-5 w-5 text-primary" />
                          Deploy to Vercel (Recommended for Beginners)
                        </CardTitle>
                        <CardDescription>
                          Vercel is the easiest way to deploy. It connects directly to your GitHub repository.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">1</span>
                            <div>
                              <p className="font-medium">Create a Vercel Account</p>
                              <p className="text-sm text-muted-foreground">
                                Go to <a href="https://vercel.com/signup" target="_blank" rel="noopener noreferrer" className="text-primary underline">vercel.com/signup</a> and sign up with your GitHub account (it's free).
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">2</span>
                            <div>
                              <p className="font-medium">Import Your Project</p>
                              <p className="text-sm text-muted-foreground">
                                Click "Add New Project" in Vercel, then select your GitHub repository. Vercel will find your project automatically.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">3</span>
                            <div>
                              <p className="font-medium">Add Environment Variables</p>
                              <p className="text-sm text-muted-foreground">
                                In the project settings, go to "Environment Variables" and add all the variables from your <code className="bg-muted px-1 rounded">.env.local</code> file.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">4</span>
                            <div>
                              <p className="font-medium">Deploy</p>
                              <p className="text-sm text-muted-foreground">
                                Click "Deploy". Vercel will build and deploy your website. You'll get a URL like <code className="bg-muted px-1 rounded">your-project.vercel.app</code>.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-xs font-medium mb-1">💡 Tip:</p>
                          <p className="text-xs text-muted-foreground">
                            Every time you push code to GitHub, Vercel will automatically deploy the new version!
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Globe className="h-5 w-5" />
                          Deploy to DigitalOcean App Platform
                        </CardTitle>
                        <CardDescription>
                          For more control and advanced features. Requires a DigitalOcean account.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">1</span>
                            <div>
                              <p className="font-medium">Create a DigitalOcean Account</p>
                              <p className="text-sm text-muted-foreground">
                                Sign up at <a href="https://www.digitalocean.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">digitalocean.com</a>.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">2</span>
                            <div>
                              <p className="font-medium">Create a New App</p>
                              <p className="text-sm text-muted-foreground">
                                Go to App Platform, click "Create App", and connect your GitHub repository.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">3</span>
                            <div>
                              <p className="font-medium">Configure Your App</p>
                              <p className="text-sm text-muted-foreground">
                                Set the build command to <code className="bg-muted px-1 rounded">npm run build</code> and start command to <code className="bg-muted px-1 rounded">npm start</code>.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">4</span>
                            <div>
                              <p className="font-medium">Add Environment Variables</p>
                              <p className="text-sm text-muted-foreground">
                                Add all environment variables from your <code className="bg-muted px-1 rounded">.env.local</code> file in the App Settings.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-bold">5</span>
                            <div>
                              <p className="font-medium">Deploy</p>
                              <p className="text-sm text-muted-foreground">
                                Click "Create Resources" and wait for deployment. You'll get a URL for your live website.
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <Terminal className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-purple-700 dark:text-purple-300 mb-1">Need Help? Use the /deploy Command</p>
                          <p className="text-sm text-purple-600 dark:text-purple-400 mb-2">
                            In Cursor or Claude Code, use <code className="bg-purple-100 dark:bg-purple-900 px-1 rounded">/deploy</code> for interactive AI guidance through the deployment process.
                          </p>
                          <p className="text-xs text-purple-600 dark:text-purple-400">
                            The AI will ask which platform you prefer and guide you step-by-step.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="mt-12">
            <CardContent className="py-8">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">You are All Set!</h3>
                  <p className="text-sm text-muted-foreground">
                    Start building by copying a prompt above or exploring the codebase.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/">
                    Back to Home
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
