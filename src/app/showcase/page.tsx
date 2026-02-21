import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, ExternalLink, Bot, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Showcase',
  description: 'See what founders are building with the Vibe Coding Starter Kit. Real startups, real results.',
};

const SHOWCASE_PROJECTS = [
  {
    name: 'Caliverse',
    description: 'A fitness and calisthenics platform helping users master bodyweight training with personalized workout plans and progress tracking.',
    url: 'https://www.caliverse.app',
    logo: {
      type: 'image' as const,
      src: 'https://www.caliverse.app/build/images/logo-primary.png',
    },
    category: 'Fitness & Health',
  },
  {
    name: 'Copy Agent',
    description: 'AI-powered copywriting assistant that helps marketers and entrepreneurs create compelling content in seconds.',
    url: 'https://copyagent.co',
    logo: {
      type: 'icon' as const,
      color: 'rgb(12,170,233)',
    },
    category: 'AI & Marketing',
  },
  {
    name: 'ScriptPal',
    description: 'Transform your ideas into professional video scripts with AI. Perfect for content creators and video producers.',
    url: 'https://scriptpal.ai',
    logo: {
      type: 'svg' as const,
      color: '#fe1817',
    },
    category: 'AI & Content',
  },
  {
    name: 'GårdLink',
    description: 'Connecting Norwegian farmers with modern farm management tools and marketplace solutions.',
    url: 'https://gardlink.no',
    logo: {
      type: 'image' as const,
      src: 'https://gardlink.no/images/logo.svg',
    },
    category: 'AgriTech',
  },
  {
    name: 'AI Mockup Generator',
    description: 'Create stunning product mockups for your e-commerce store, print-on-demand business, or Etsy shop. No photographers needed. Powered by AI.',
    url: 'https://aimockupgenerator.co',
    logo: {
      type: 'sparkles' as const,
      color: 'oklab(0.585 0.0252147 -0.202436 / 0.5)',
    },
    category: 'E-commerce & AI',
  },
];

function ProjectLogo({ project }: { project: typeof SHOWCASE_PROJECTS[0] }) {
  if (project.logo.type === 'image') {
    return (
      <img 
        src={project.logo.src} 
        alt={project.name} 
        className="h-10 w-auto"
      />
    );
  }
  
  if (project.logo.type === 'icon') {
    return (
      <div className="flex items-center gap-2 text-xl font-bold" style={{ color: project.logo.color }}>
        <Bot className="h-8 w-8" />
        {project.name}
      </div>
    );
  }
  
  if (project.logo.type === 'svg' && project.name === 'ScriptPal') {
    return (
      <div className="flex items-center gap-2 text-xl font-bold text-white">
        <svg width="32" height="32" viewBox="0 0 48 48" fill={project.logo.color}>
          <path d="M24 4.5c-1.4 0-2.77.16-4.09.45l10.94 17.14 6.37-12.22C33.8 6.55 29.14 4.5 24 4.5zm-4.74.59c-6.1 1.57-11.03 6.09-13.16 11.95l20.74 0-7.58-11.95zm18.45 5.26l-9.73 18.59 14.26 0c.5-1.71.8-3.53.8-5.4 0-5.13-2.04-9.77-5.33-13.19zM5.91 17.7c-.6 1.85-.93 3.81-.93 5.85 0 4.62 1.66 8.86 4.4 12.15l10.28-17.79.07-.07.1-.14-13.92 0zm10.94 6.37l-6.99 12.15c3.49 3.9 8.52 6.37 14.16 6.37 1.41 0 2.77-.16 4.09-.45l-11.26-18.07zm4.19 5.51l7.76 12.4c6.24-1.62 11.24-6.32 13.26-12.4l-21.02 0z"/>
        </svg>
        ScriptPal
      </div>
    );
  }
  
  if (project.logo.type === 'sparkles') {
    return (
      <div className="flex items-center gap-2 text-xl font-bold text-white">
        <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: project.logo.color }}>
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        {project.name}
      </div>
    );
  }
  
  return null;
}

export default function ShowcasePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background-dark">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-12 lg:pt-24 lg:pb-16">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-40"></div>
          </div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl mb-6">
                Built with <span className="text-primary">Vibe Coding Starter Kit</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed">
                Real startups launched by non-technical founders using our kit. 
                These projects went from idea to production in days, not months.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="pb-20 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {SHOWCASE_PROJECTS.map((project) => (
                <Card 
                  key={project.name}
                  className="group rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-all overflow-hidden"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center min-h-[40px]">
                        <ProjectLogo project={project} />
                      </div>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <a 
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                    >
                      Visit {project.name}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-4">
                Ready to build your startup?
              </h2>
              <p className="text-gray-400 mb-8">
                Join these founders and launch your MVP this weekend.
              </p>
              <Button 
                className="bg-primary hover:bg-primary-hover text-background-dark font-bold px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(132,204,22,0.25)] transition-all hover:translate-y-[-2px]"
                asChild
              >
                <Link href="/pricing">
                  Get the Kit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
