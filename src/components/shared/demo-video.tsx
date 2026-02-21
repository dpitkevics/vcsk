'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

// TODO: Replace with authentic VCSK demo video showing real workflow
// const YOUTUBE_VIDEO_ID = '4SywZzPKOgA'; // FAKE ID - REMOVED
const YOUTUBE_VIDEO_ID = 'PLACEHOLDER'; // Will be replaced with real demo video

export function DemoVideo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="block relative mx-auto max-w-4xl w-full aspect-video rounded-xl overflow-hidden shadow-[0_0_50px_rgba(132,204,22,0.15)] bg-[#0D1117] border border-white/10 group cursor-pointer transition-all hover:shadow-[0_0_60px_rgba(132,204,22,0.25)] hover:border-primary/30"
        aria-label="Play demo video"
      >
        {/* Code block background */}
        <div className="absolute inset-0 p-4 sm:p-6 flex flex-col">
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/60"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500/60"></div>
              <div className="h-3 w-3 rounded-full bg-green-500/60"></div>
            </div>
            <div className="ml-3 px-3 py-1 rounded bg-white/5 text-xs font-mono text-gray-500">
              src/app/page.tsx
            </div>
          </div>

          {/* Code lines - authentic Vibe Coding Starter Kit code */}
          <pre className="font-mono text-xs sm:text-sm text-left space-y-1 sm:space-y-1.5 opacity-50 pl-2 sm:pl-4">
            <div>
              <span className="text-purple-400">import</span>
              <span className="text-gray-300">{' { '}</span>
              <span className="text-primary">Header</span>
              <span className="text-gray-300">{' } '}</span>
              <span className="text-purple-400">from</span>
              <span className="text-orange-300"> &apos;@/components/shared/header&apos;</span>
            </div>
            <div>
              <span className="text-purple-400">import</span>
              <span className="text-gray-300">{' { '}</span>
              <span className="text-primary">Button</span>
              <span className="text-gray-300">{' } '}</span>
              <span className="text-purple-400">from</span>
              <span className="text-orange-300"> &apos;@/components/ui/button&apos;</span>
            </div>
            <div>
              <span className="text-purple-400">import</span>
              <span className="text-gray-300">{' { '}</span>
              <span className="text-primary">ArrowRight</span>
              <span className="text-gray-300">{' } '}</span>
              <span className="text-purple-400">from</span>
              <span className="text-orange-300"> &apos;lucide-react&apos;</span>
            </div>
            <div className="h-2"></div>
            <div>
              <span className="text-purple-400">export default function</span>
              <span className="text-yellow-200"> LandingPage</span>
              <span className="text-gray-300">() {'{'}</span>
            </div>
            <div>
              <span className="text-purple-400">{'  return'}</span>
              <span className="text-gray-300"> (</span>
            </div>
            <div>
              <span className="text-gray-300">{'    '}&lt;</span>
              <span className="text-primary">main</span>
              <span className="text-gray-300">&gt;</span>
            </div>
            <div>
              <span className="text-gray-300">{'      '}&lt;</span>
              <span className="text-primary">Header</span>
              <span className="text-gray-300"> /&gt;</span>
            </div>
            <div>
              <span className="text-gray-300">{'      '}&lt;</span>
              <span className="text-primary">h1</span>
              <span className="text-gray-300">&gt;</span>
              <span className="text-gray-400">Build Your Business</span>
              <span className="text-gray-300">&lt;/</span>
              <span className="text-primary">h1</span>
              <span className="text-gray-300">&gt;</span>
            </div>
            <div>
              <span className="text-gray-300">{'      '}&lt;</span>
              <span className="text-primary">Button</span>
              <span className="text-gray-300">&gt;Get Started &lt;</span>
              <span className="text-primary">ArrowRight</span>
              <span className="text-gray-300"> /&gt;&lt;/</span>
              <span className="text-primary">Button</span>
              <span className="text-gray-300">&gt;</span>
            </div>
            <div>
              <span className="text-gray-300">{'    '}&lt;/</span>
              <span className="text-primary">main</span>
              <span className="text-gray-300">&gt;</span>
            </div>
            <div>
              <span className="text-gray-300">{'  '})</span>
            </div>
            <div>
              <span className="text-gray-300">{'}'}</span>
            </div>
          </pre>
        </div>

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent">
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-background-dark shadow-[0_0_30px_rgba(132,204,22,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(132,204,22,0.7)]">
              <Play className="h-9 w-9 ml-1" />
            </div>
            <span className="text-white font-semibold text-lg">Watch the Demo</span>
            <span className="text-gray-400 text-sm">8 min • From Idea to Launch</span>
          </div>
        </div>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl w-[90vw] p-0 bg-black border-white/10 overflow-hidden">
          <VisuallyHidden>
            <DialogTitle>Demo Video</DialogTitle>
          </VisuallyHidden>
          <div className="aspect-video">
            {isOpen && YOUTUBE_VIDEO_ID === 'PLACEHOLDER' && (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center p-8 text-center">
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold mb-4">Authentic Demo Coming Soon!</h3>
                  <p className="text-gray-300 mb-6">
                    We're creating an authentic demo video showing the real VCSK workflow:
                  </p>
                  <ul className="text-left space-y-2 text-sm text-gray-400">
                    <li>• AI Commands in Action (/bootstrap, /project-plan)</li>
                    <li>• Figma Design-to-Code Automation</li>
                    <li>• Zero-Config Stripe & Database Setup</li>
                    <li>• One-Click Deploy to Production</li>
                    <li>• From Idea to Launch in Under an Hour</li>
                  </ul>
                  <p className="text-xs text-gray-500 mt-6">
                    No fake content - only real VCSK features in action.
                  </p>
                </div>
              </div>
            )}
            {isOpen && YOUTUBE_VIDEO_ID !== 'PLACEHOLDER' && (
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                title="Vibe Coding Starter Kit Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
