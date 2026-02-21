'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Terminal, Menu } from 'lucide-react';
import { useState } from 'react';
import kitConfig from '../../../kit.config.json';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md transform-gpu m-0 [-webkit-sticky:top-0]" style={{ position: 'sticky', WebkitBackfaceVisibility: 'hidden' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between box-border">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark shadow-[0_0_15px_rgba(132,204,22,0.4)]">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Vibe Coding Starter Kit</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="relative text-sm font-medium text-gray-400 hover:text-primary transition-colors leading-normal py-2"
            >
              Home
            </Link>
            <Link 
              href="/pricing" 
              className="relative text-sm font-medium text-gray-400 hover:text-primary transition-colors leading-normal py-2"
            >
              Pricing
            </Link>
            <Link 
              href="/contact" 
              className="relative text-sm font-medium text-gray-400 hover:text-primary transition-colors leading-normal py-2"
            >
              Contact
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Button 
              className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-background-dark transition-all hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(132,204,22,0.3)]"
              asChild
            >
              <Link href="/pricing">Get Started</Link>
            </Button>
            <button 
              className="md:hidden p-2 text-white hover:text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 py-4 space-y-2">
            <Link 
              href="/" 
              className="block px-4 py-2 text-sm font-medium text-gray-400 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/pricing" 
              className="block px-4 py-2 text-sm font-medium text-gray-400 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link 
              href="/contact" 
              className="block px-4 py-2 text-sm font-medium text-gray-400 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="px-4 pt-2">
              <Button 
                className="w-full h-9 bg-primary text-background-dark font-bold"
                asChild
              >
                <Link href="/pricing" onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
