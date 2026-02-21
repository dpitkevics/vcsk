import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/components/shared/header';
import { DemoVideo } from '@/components/shared/demo-video';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Terminal,
  Play,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Bot,
  Wand2,
  BookOpen,
  Code2,
  Shield,
  Figma,
  Sparkles
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LeadMagnet } from '@/components/shared/lead-magnet';

export const metadata: Metadata = {
  title: 'Vibe Coding Starter Kit - Build Your Business In Hours, Not Weeks',
  description: 'The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready. Launch your MVP this weekend with Next.js, Supabase, and 50+ components.',
  openGraph: {
    title: 'Vibe Coding Starter Kit - Build Your Business In Hours, Not Weeks',
    description: 'The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready.',
  },
};

export default function LandingPage() {
  return (
    <>
      <Header />
      <div>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] opacity-30"></div>
          </div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <div className="flex flex-col gap-6 max-w-2xl">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-primary shadow-sm backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#84CC16]"></span>
                  New: Claude Code Support
                </div>
                
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                  Build Your Business In <span className="relative whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-primary via-lime-400 to-accent">Hours</span>, Not Weeks.
                </h1>
                
                <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                  The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready. Launch your MVP this weekend.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Button 
                    className="flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-background-dark shadow-[0_0_20px_rgba(132,204,22,0.25)] transition-all hover:translate-y-[-2px] hover:shadow-[0_0_25px_rgba(132,204,22,0.4)] hover:bg-primary-hover"
                    asChild
                  >
                    <Link href="/pricing">
                      Get the Kit
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20"
                    asChild
                  >
                    <Link href="#demo">
                      <Play className="mr-2 h-5 w-5 text-primary" />
                      Watch Demo
                    </Link>
                  </Button>
                </div>
                
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-background-dark font-bold text-lg">
                      D
                    </div>
                    <div className="text-left">
                      <p className="text-white font-semibold text-sm">Built by Daniel Sandnes</p>
                      <p className="text-gray-400 text-xs">12+ years dev • Built Caliverse (paying users)</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative lg:ml-auto w-full max-w-[600px]">
                <div className="relative rounded-2xl bg-[#0D1117] p-2 shadow-2xl ring-1 ring-white/10">
                  <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl pointer-events-none"></div>
                  <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl pointer-events-none"></div>
                  <div className="flex items-center gap-2 border-b border-white/5 bg-[#161b22] px-4 py-3 rounded-t-xl">
                    <div className="flex gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="ml-4 flex rounded bg-black/30 border border-white/5 px-3 py-1 text-xs font-mono text-gray-400">
                      app/page.tsx
                    </div>
                  </div>
                  <div className="bg-[#0D1117] p-4 rounded-b-xl overflow-hidden relative aspect-[4/3] group">
                    <div className="font-mono text-sm text-gray-300 leading-relaxed">
                      <span className="text-purple-400">import</span> {'{'} <span className="text-primary">Button</span> {'}'} <span className="text-purple-400">from</span> <span className="text-orange-300">&apos;@/components/ui&apos;</span>;
                      <br/>
                      <br/>
                      <span className="text-purple-400">export default</span> <span className="text-blue-400">function</span> <span className="text-yellow-200">Home</span>() {'{'}
                      <br/>
                      &nbsp;&nbsp;<span className="text-purple-400">return</span> (
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-primary">main</span> className=<span className="text-orange-300">&quot;container&quot;</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-primary">h1</span>&gt;Launch Your Startup&lt;/<span className="text-primary">h1</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-primary">Button</span> variant=<span className="text-orange-300">&quot;default&quot;</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Get Started
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-primary">Button</span>&gt;
                      <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-primary">main</span>&gt;
                      <br/>
                      &nbsp;&nbsp;);
                      <br/>
                      {'}'}
                    </div>
                    <div className="absolute bottom-6 right-6 bg-surface-light rounded-lg shadow-xl p-4 w-48 transform rotate-[-3deg] transition-transform group-hover:rotate-0 group-hover:scale-105 border border-white/10">
                      <div className="h-2 w-12 bg-white/10 rounded mb-2"></div>
                      <div className="h-8 w-full bg-primary rounded mb-2 flex items-center justify-center text-xs font-bold text-background-dark shadow-sm">Launch Now</div>
                      <div className="flex gap-1">
                        <div className="h-2 w-full bg-white/5 rounded"></div>
                        <div className="h-2 w-1/3 bg-white/5 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Credibility Section */}
        <section className="py-16 bg-surface/30 border-y border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-background-dark font-bold text-xl">
                  D
                </div>
                <div className="text-left">
                  <h3 className="text-white font-semibold">Daniel Sandnes</h3>
                  <p className="text-gray-400 text-sm">Founder & Developer</p>
                </div>
              </div>
              <p className="text-gray-300 max-w-2xl mx-auto mb-6">
                12+ years building software. Created Caliverse (subscription SaaS with paying customers), CopyAgent (AI tool), 
                and GårdLink (Norwegian farming platform). This entire website was built using the Vibe Coding Starter Kit - 
                <strong className="text-white">it's living proof the system works</strong>.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Real developer building real products</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Proven track record with paying customers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>This site is living proof VCSK works</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Projects Section */}
        <section className="border-y border-white/5 bg-surface/50 py-10">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="mb-6 text-sm font-semibold text-gray-500 uppercase tracking-widest">Built by the same founder</p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
              <a 
                href="https://www.caliverse.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-60 grayscale transition-[opacity,filter] duration-300 hover:grayscale-0 hover:opacity-100 will-change-[opacity,filter]"
              >
                <img 
                  src="https://www.caliverse.app/build/images/logo-primary.png" 
                  alt="Caliverse" 
                  className="h-10 w-auto"
                />
              </a>
              <a 
                href="https://copyagent.co" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xl font-bold text-gray-400 grayscale opacity-60 transition-[opacity,filter,color] duration-300 hover:grayscale-0 hover:opacity-100 hover:text-[rgb(12,170,233)] will-change-[opacity,filter]"
              >
                <Bot className="h-8 w-8" />
                Copy Agent
              </a>
              <a 
                href="https://scriptpal.ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xl font-bold text-gray-400 grayscale opacity-60 transition-[opacity,filter,color] duration-300 hover:grayscale-0 hover:opacity-100 hover:text-white group will-change-[opacity,filter]"
              >
                <svg width="32" height="32" viewBox="0 0 48 48" fill="#fe1817">
                  <path d="M24 4.5c-1.4 0-2.77.16-4.09.45l10.94 17.14 6.37-12.22C33.8 6.55 29.14 4.5 24 4.5zm-4.74.59c-6.1 1.57-11.03 6.09-13.16 11.95l20.74 0-7.58-11.95zm18.45 5.26l-9.73 18.59 14.26 0c.5-1.71.8-3.53.8-5.4 0-5.13-2.04-9.77-5.33-13.19zM5.91 17.7c-.6 1.85-.93 3.81-.93 5.85 0 4.62 1.66 8.86 4.4 12.15l10.28-17.79.07-.07.1-.14-13.92 0zm10.94 6.37l-6.99 12.15c3.49 3.9 8.52 6.37 14.16 6.37 1.41 0 2.77-.16 4.09-.45l-11.26-18.07zm4.19 5.51l7.76 12.4c6.24-1.62 11.24-6.32 13.26-12.4l-21.02 0z"/>
                </svg>
                ScriptPal
              </a>
              <a 
                href="https://gardlink.no" 
                target="_blank" 
                rel="noopener noreferrer"
                className="grayscale opacity-60 transition-[opacity,filter] duration-300 hover:grayscale-0 hover:opacity-100 will-change-[opacity,filter]"
              >
                <img 
                  src="https://gardlink.no/images/logo.svg" 
                  alt="GårdLink" 
                  className="h-6 w-auto"
                />
              </a>
              <a 
                href="https://aimockupgenerator.co" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xl font-bold text-gray-400 grayscale opacity-60 transition-[opacity,filter,color] duration-300 hover:grayscale-0 hover:opacity-100 hover:text-white group will-change-[opacity,filter]"
              >
                <div className="h-8 w-8 rounded-lg bg-gray-600 group-hover:bg-[oklab(0.585_0.0252147_-0.202436/0.5)] flex items-center justify-center transition-colors">
                  <Sparkles className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors" />
                </div>
                AI Mockup Generator
              </a>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-20 bg-background-dark">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Building from scratch?<br />
                  <span className="text-gray-500">Good luck with that.</span>
                </h2>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>8 hrs setting up auth & database</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>6 hrs handling Stripe & webhooks</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>12 hrs implementing designs pixel-perfect</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>15 hrs debugging AI-generated code</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>8 hrs figuring out deployment</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>6 hrs configuring SEO & emails</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <span className="text-red-400">✗</span>
                    <span>∞ hrs overthinking architecture...</span>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3 text-white font-bold text-base">
                      <span className="text-red-400">=</span>
                      <span>100+ hours of headaches</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative bg-surface border border-white/10 rounded-2xl p-8 shadow-[0_0_60px_-10px_rgba(132,204,22,0.3)]">
                  <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-medium">
                      <CheckCircle2 className="h-4 w-4" />
                      There&apos;s a better way
                    </div>
                    <h3 className="text-2xl font-bold text-white">With Vibe Coding Starter Kit</h3>
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-3 text-gray-200">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                        <span>Pre-built boilerplate (payments, auth, emails)</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-200">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                        <span>17+ AI commands for every stage of building</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-200">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                        <span>Design-to-code from Figma/Google Stitch</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-200">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                        <span>Deploy with confidence using /deploy-prep and /deploy</span>
                      </div>
                    </div>
                    <div className="pt-4">
                      <p className="text-4xl font-black text-primary">Save 100+ hours</p>
                      <p className="text-gray-400 text-sm mt-1">from idea to launch</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section className="py-20 lg:py-28 bg-background-dark relative" id="demo">
          <div className="absolute inset-0 bg-surface/20 skew-y-3 transform origin-top-left -z-10 h-full w-full"></div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">See how it works</h2>
              <p className="text-lg text-gray-400 mb-8">Experience the AI-powered workflow that makes building SaaS products effortless.</p>
              
              <div className="bg-surface border border-white/10 rounded-xl p-8">
                <h3 className="text-white font-semibold mb-4">Demo video coming soon!</h3>
                <p className="text-gray-400 mb-6">We're recording a comprehensive walkthrough showing the entire process: from idea to deployed SaaS using VCSK's AI commands.</p>
                <div className="space-y-3 text-left max-w-md mx-auto">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>AI commands in action (/project-plan, /deploy, etc.)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Real-time building from scratch</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Complete deployment process</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background-card" id="features">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <Rocket className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Zero Config Setup</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Generate a new project, configure your brand, and start building immediately. Skip the boilerplate and focus on your product.</p>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <Wand2 className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Powerful AI Commands</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Built-in commands like /project-plan, /deploy, /preflight, and more to build, verify, and ship your project with confidence.</p>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <Figma className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Design to Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Import designs from Google Stitch, Figma, or simply paste a screenshot. Turn any visual into pixel-perfect code.</p>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <Code2 className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Senior-Level Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Every line of generated code is professional, well-structured, and follows best practices. Code a senior developer would be proud of.</p>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <BookOpen className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Comprehensive Guides</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Extensive documentation covering everything from setup to deployment. Never get stuck wondering what to do next.</p>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-8 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary [&>svg]:text-primary [&>svg]:group-hover:text-black">
                    <Shield className="h-6 w-6 transition-colors" />
                  </div>
                  <CardTitle className="mb-2 text-xl font-bold text-white">Production Ready</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Security best practices, deployment checklists, and verification commands built-in. Ship with confidence.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Authentic Social Proof Section */}
        <section className="py-20 bg-surface/20 border-y border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">Real projects, real results</h2>
              <p className="text-lg text-gray-400">Built with the same toolkit you're getting</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="group rounded-2xl bg-surface p-6 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-white mb-2">This Website</CardTitle>
                  <p className="text-primary text-sm font-medium">vibecodingstarterkit.io</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">Built entirely with VCSK using AI commands. From concept to live site in one weekend.</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Living proof of concept</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-6 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-white mb-2">Caliverse</CardTitle>
                  <p className="text-primary text-sm font-medium">caliverse.app</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">Subscription SaaS for content creators. Built with the same patterns and has paying customers.</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Real revenue, real users</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="group rounded-2xl bg-surface p-6 shadow-lg transition-all hover:bg-surface-light border border-white/5 hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-white mb-2">CopyAgent</CardTitle>
                  <p className="text-primary text-sm font-medium">copyagent.co</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">AI-powered copy assistant. Demonstrates the AI integration patterns included in VCSK.</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>AI-first development</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-16 text-center">
              <div className="bg-surface border border-white/10 rounded-xl p-6 max-w-2xl mx-auto">
                <h3 className="text-white font-semibold mb-3">"This kit contains everything I've learned building SaaS products"</h3>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-background-dark font-bold text-sm">
                    D
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium text-sm">Daniel Sandnes</p>
                    <p className="text-gray-400 text-xs">Founder & Developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 lg:py-28 bg-background-dark" id="comparison">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Why builders choose Vibe Coding Starter Kit</h2>
              <p className="mt-4 text-lg text-gray-400">Stop overpaying for tools that lock you in.</p>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[800px] rounded-2xl border border-white/10 bg-surface/50 shadow-xl backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="p-6 text-sm font-semibold text-gray-400">Features</th>
                      <th className="p-6 text-lg font-bold text-white bg-primary/10 border-x border-white/10 relative whitespace-nowrap">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_10px_#84CC16]"></div>
                        Vibe Coding Starter Kit
                      </th>
                      <th className="p-6 text-sm font-semibold text-gray-400">Lovable</th>
                      <th className="p-6 text-sm font-semibold text-gray-400">ShipFast</th>
                      <th className="p-6 text-sm font-semibold text-gray-400">Dev Agency</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">Price</td>
                      <td className="p-6 text-lg font-bold text-primary bg-primary/5 border-x border-white/10 shadow-[inset_0_0_20px_rgba(132,204,22,0.05)]">$99 One-time</td>
                      <td className="p-6 text-sm text-gray-500">$49/month</td>
                      <td className="p-6 text-sm text-gray-500">$99 One-time</td>
                      <td className="p-6 text-sm text-gray-500">$10,000+</td>
                    </tr>
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">Project Setup</td>
                      <td className="p-6 bg-primary/5 border-x border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          Native App
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-500">Web Platform</td>
                      <td className="p-6 text-sm text-gray-500">Git Clone</td>
                      <td className="p-6 text-sm text-gray-500">4-8 Weeks</td>
                    </tr>
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">AI-Powered Building</td>
                      <td className="p-6 bg-primary/5 border-x border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          Cursor & Claude Code + MCP
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-500">Proprietary AI</td>
                      <td className="p-6 text-sm text-gray-500">None</td>
                      <td className="p-6 text-sm text-gray-500">None</td>
                    </tr>
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">Documentation</td>
                      <td className="p-6 bg-primary/5 border-x border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          Comprehensive
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-500">Limited</td>
                      <td className="p-6 text-sm text-gray-500">Basic</td>
                      <td className="p-6 text-sm text-gray-500">Custom</td>
                    </tr>
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">Design to Code</td>
                      <td className="p-6 bg-primary/5 border-x border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          Stitch + Figma
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-500">Built-in</td>
                      <td className="p-6 text-sm text-gray-500">Manual</td>
                      <td className="p-6 text-sm text-gray-500">Custom</td>
                    </tr>
                    <tr>
                      <td className="p-6 text-sm font-medium text-gray-300">Recurring Fees</td>
                      <td className="p-6 bg-primary/5 border-x border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          None
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-500">Yes, forever</td>
                      <td className="p-6 text-sm text-gray-500">None</td>
                      <td className="p-6 text-sm text-gray-500">Maintenance</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview Section */}
        <section className="py-20 bg-surface/30 border-y border-white/5" id="pricing">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto rounded-3xl bg-surface-light border border-white/10 p-8 lg:p-12 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 text-white">
                <h2 className="text-3xl font-bold mb-4">Launch Your Startup</h2>
                <p className="text-gray-300 mb-8 text-lg">Get lifetime access to the Vibe Coding Starter Kit. One-time purchase, use for unlimited projects.</p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-gray-200">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Full Next.js 16.1 Boilerplate</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-200">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Stripe & Authentication pre-built</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-200">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Database schema & UI Components</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-200">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Free Updates to All Future Features</span>
                  </li>
                </ul>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-sm">🔒</span>
                  Secure payment via Stripe
                </div>
              </div>
              <div className="relative z-10 bg-background-dark border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl">
                <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wide mb-2">Lifetime License</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-black text-white">$99</span>
                  <span className="text-lg text-gray-400">one-time</span>
                </div>
                <Button 
                  className="w-full bg-primary hover:bg-primary-hover text-background-dark font-bold text-lg py-4 px-6 rounded-xl transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(132,204,22,0.3)] mb-4"
                  asChild
                >
                  <Link href="/pricing">Get Instant Access</Link>
                </Button>
                <p className="text-xs text-gray-500">30-day money-back guarantee. No questions asked.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background-dark">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                <AccordionTrigger className="text-white font-medium">Do I need to know how to code?</AccordionTrigger>
                <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                  Not really! While basic knowledge helps, the kit is designed to work with Cursor and Claude Code. You simply describe what you want in plain English, and the AI writes the code using our pre-configured patterns.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                <AccordionTrigger className="text-white font-medium">Can I use this for client projects?</AccordionTrigger>
                <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                  Absolutely. Once you buy the kit, you have a commercial license to build unlimited projects for yourself or your clients. There are no recurring fees.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                <AccordionTrigger className="text-white font-medium">What stack does it use?</AccordionTrigger>
                <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                  It uses the modern &quot;T3-ish&quot; stack: Next.js 16.1 (App Router), Tailwind CSS, TypeScript, Supabase (or Postgres), and Stripe. It&apos;s the industry standard for 2026.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                <AccordionTrigger className="text-white font-medium">Is there a money-back guarantee?</AccordionTrigger>
                <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                  Yes! We offer a 30-day money-back guarantee, no questions asked. If the kit doesn&apos;t meet your expectations, just reach out and we&apos;ll refund you in full.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                <AccordionTrigger className="text-white font-medium">Will I get future updates?</AccordionTrigger>
                <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                  Absolutely! Your purchase includes free updates to all future features. As we add new integrations, components, and improvements, you&apos;ll get access at no extra cost.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Lead Magnet Section */}
        <LeadMagnet />

        {/* Final CTA Section */}
        <section className="py-20 lg:py-28 bg-surface/30 border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl bg-gradient-to-br from-surface-light to-surface p-8 lg:p-16 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10 text-center max-w-3xl mx-auto">
                <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
                  Ready to launch your startup?
                </h2>
                <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
                  Stop spending weeks on setup. Get the Vibe Coding Starter Kit and start building your product today.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <Button 
                    className="flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-lg font-bold text-background-dark shadow-[0_0_30px_rgba(132,204,22,0.3)] transition-all hover:translate-y-[-2px] hover:shadow-[0_0_40px_rgba(132,204,22,0.5)] hover:bg-primary-hover"
                    asChild
                  >
                    <Link href="/pricing">
                      Get Instant Access - $99
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
                
                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Lifetime updates included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Use for unlimited projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
