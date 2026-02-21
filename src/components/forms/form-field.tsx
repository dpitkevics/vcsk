import * as React from 'react';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/input';

export interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({ label, error, required, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
        {required && <span className="text-semantic-error-500 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-sm text-semantic-error-500">{error}</p>}
    </div>
  );
}

