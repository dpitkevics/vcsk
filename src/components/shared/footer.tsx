import Link from 'next/link';
import { Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface pt-16 pb-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-4 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-background-dark">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-white">Vibe Coding Starter Kit</span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              Empowering non-technical founders to build profitable software businesses without the headache.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/#features">
                  Features
                </Link>
              </li>
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/pricing">
                  Pricing
                </Link>
              </li>
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/showcase">
                  Showcase
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/privacy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="text-sm text-gray-400 hover:text-primary transition-colors" href="/terms">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Vibe Coding Starter Kit. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="flex h-2 w-2 rounded-full bg-primary shadow-[0_0_5px_#84CC16]"></span>
            <span className="text-xs text-gray-400">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
