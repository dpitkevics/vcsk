import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { Mail, Clock } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Vibe Coding Starter Kit team. We\'re here to help with questions about the starter kit.',
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="flex-grow relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider w-fit">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  Support
                </span>
                <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
                  Questions? <br/>We&apos;re here to help.
                </h1>
                <p className="text-lg text-gray-400 font-normal leading-relaxed">
                  Whether you&apos;re technical or just getting started with your first venture, reach out to the Vibe Coding Starter Kit team. We&apos;re happy to answer questions about the starter kit.
                </p>
              </div>
              
              <div className="flex flex-col gap-6 mt-4">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-surface border border-white/10 shadow-sm shrink-0 text-primary transition-colors">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Email us</p>
                    <a className="text-lg font-bold hover:text-primary transition-colors text-white" href="mailto:hello@vibecodingstarterkit.io">
                      hello@vibecodingstarterkit.io
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We usually reply within 24 hours.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-surface border border-white/10 shadow-sm shrink-0 text-primary transition-colors">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Response time</p>
                    <p className="text-lg font-bold text-white">Within 24 hours</p>
                    <p className="text-sm text-gray-500 mt-1">Monday to Friday, 9am - 6pm CET</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <div className="bg-surface rounded-3xl p-8 lg:p-10 shadow-xl border border-white/10 backdrop-blur-sm">
                <ContactForm />
              </div>
            </div>
          </div>
          
          <div className="mt-24 border-t border-white/10 pt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-400">Common questions about contacting us and getting support.</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                  <AccordionTrigger className="text-white font-medium">How quickly will I get a response?</AccordionTrigger>
                  <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                    We typically respond within 24 hours on business days (Monday to Friday). For urgent issues related to purchases or technical problems, we aim to respond even faster.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                  <AccordionTrigger className="text-white font-medium">What kind of support do you offer?</AccordionTrigger>
                  <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                    We offer email support for all customers. This includes help with setup, technical questions about the starter kit, billing inquiries, and general questions about using the kit with Cursor and Claude Code.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                  <AccordionTrigger className="text-white font-medium">Can I get help setting up my project?</AccordionTrigger>
                  <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                    Yes! We&apos;re happy to help you get started. The kit comes with comprehensive documentation, and if you get stuck, just reach out and we&apos;ll guide you through the setup process.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                  <AccordionTrigger className="text-white font-medium">What if I have a technical issue?</AccordionTrigger>
                  <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                    For technical issues, please include as much detail as possible in your message: what you were trying to do, what happened, and any error messages you saw. This helps us resolve your issue quickly.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
                  <AccordionTrigger className="text-white font-medium">How do I request a refund?</AccordionTrigger>
                  <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                    We offer a 30-day money-back guarantee. If you&apos;re not satisfied with the starter kit, simply send us an email with your purchase details and we&apos;ll process your refund promptly, no questions asked.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
