'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Send, CheckCircle2, AlertCircle, Loader2, User, Mail, MessageSquare } from 'lucide-react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

interface FormErrors {
  fullName?: string[];
  email?: string[];
  subject?: string[];
  message?: string[];
}

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('loading');
    setErrorMessage('');
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
        setFormState('error');
        return;
      }

      setFormState('success');
    } catch {
      setErrorMessage('Unable to send your message. Please check your connection and try again.');
      setFormState('error');
    }
  };

  const resetForm = () => {
    setFormState('idle');
    setErrorMessage('');
    setFieldErrors({});
  };

  const [subject, setSubject] = useState('');

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {formState === 'success' ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-4">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-white">Message Sent!</h3>
          <p className="text-gray-400 mb-4">
            Thank you for reaching out. We will get back to you soon.
          </p>
          <Button variant="outline" onClick={resetForm} className="border-white/10 bg-white/5 hover:bg-white/10">
            Send Another Message
          </Button>
        </div>
      ) : (
        <>
          {formState === 'error' && errorMessage && (
            <Alert variant="destructive" className="bg-red-500/10 border-red-500/20">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-red-400">{errorMessage}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-200">Full Name</span>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <User className="h-5 w-5" />
                </div>
                <Input 
                  name="fullName"
                  placeholder="Jane Doe" 
                  required
                  disabled={formState === 'loading'}
                  className={`w-full h-14 pl-12 pr-4 rounded-xl border border-white/10 bg-background-dark text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${fieldErrors.fullName ? 'border-destructive' : ''}`}
                />
              </div>
              {fieldErrors.fullName && (
                <p className="text-sm text-destructive">{fieldErrors.fullName[0]}</p>
              )}
            </label>
            
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-200">Work Email</span>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail className="h-5 w-5" />
                </div>
                <Input 
                  name="email"
                  type="email" 
                  placeholder="jane@company.com" 
                  required
                  disabled={formState === 'loading'}
                  className={`w-full h-14 pl-12 pr-4 rounded-xl border border-white/10 bg-background-dark text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${fieldErrors.email ? 'border-destructive' : ''}`}
                />
              </div>
              {fieldErrors.email && (
                <p className="text-sm text-destructive">{fieldErrors.email[0]}</p>
              )}
            </label>
          </div>
          
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-gray-200">Subject</span>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <MessageSquare className="h-5 w-5" />
              </div>
              <Select name="subject" value={subject} onValueChange={setSubject} required disabled={formState === 'loading'}>
                <SelectTrigger className={`w-full h-14 pl-12 pr-10 rounded-xl border border-white/10 bg-background-dark text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${fieldErrors.subject ? 'border-destructive' : ''}`}>
                  <SelectValue placeholder="Select a topic..." />
                </SelectTrigger>
                <SelectContent className="bg-surface border-white/10">
                  <SelectItem value="sales">Sales Question</SelectItem>
                  <SelectItem value="support">Technical Support</SelectItem>
                  <SelectItem value="partnerships">Partnerships</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {fieldErrors.subject && (
              <p className="text-sm text-destructive">{fieldErrors.subject[0]}</p>
            )}
          </label>
          
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-gray-200">How can we help?</span>
            <Textarea 
              name="message"
              placeholder="Tell us a bit about your project or question..."
              className={`w-full min-h-[160px] p-4 rounded-xl border border-white/10 bg-background-dark text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none ${fieldErrors.message ? 'border-destructive' : ''}`}
              required
              disabled={formState === 'loading'}
            />
            {fieldErrors.message && (
              <p className="text-sm text-destructive">{fieldErrors.message[0]}</p>
            )}
          </label>
          
          <Button 
            type="submit" 
            className="mt-2 w-full h-14 flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-background-dark font-bold text-base transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20"
            disabled={formState === 'loading'}
          >
            {formState === 'loading' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="h-5 w-5" />
              </>
            )}
          </Button>
          
          <p className="text-center text-xs text-gray-400 mt-2">
            By sending this message, you agree to our <a className="underline hover:text-primary transition-colors" href="/terms">Terms of Service</a> and <a className="underline hover:text-primary transition-colors" href="/privacy">Privacy Policy</a>.
          </p>
        </>
      )}
    </form>
  );
}
