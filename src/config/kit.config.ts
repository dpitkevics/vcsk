export interface KitConfig {
  projectName: string;
  projectPath: string;
  brand: {
    name: string;
    tagline: string;
    description: string;
  };
  colors: {
    primary: string;
    accent: string;
    neutral: string;
  };
  typography: {
    display: string;
    body: string;
    mono?: string;
  };
  integrations: {
    supabase: boolean;
    stripe: boolean;
    resend: boolean;
    posthog: boolean;
  };
  pages: {
    landing: boolean;
    auth: boolean;
    dashboard: boolean;
    blog: boolean;
    pricing: boolean;
    contact: boolean;
    styleGuide: boolean;
  };
}

import kitConfigJson from '../../kit.config.json';

export const kitConfig: KitConfig = kitConfigJson as KitConfig;
