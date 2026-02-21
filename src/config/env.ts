import { z } from 'zod';

const emptyStringToUndefined = (val: unknown) => 
  val === '' ? undefined : val;

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.preprocess(emptyStringToUndefined, z.string().url().optional()),
  NEXT_PUBLIC_SUPABASE_URL: z.preprocess(emptyStringToUndefined, z.string().url().optional()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.preprocess(emptyStringToUndefined, z.string().min(1).optional()),
  SUPABASE_SERVICE_ROLE_KEY: z.preprocess(emptyStringToUndefined, z.string().min(1).optional()),
  STRIPE_SECRET_KEY: z.preprocess(emptyStringToUndefined, z.string().startsWith('sk_').optional()),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.preprocess(emptyStringToUndefined, z.string().startsWith('pk_').optional()),
  NEXT_PUBLIC_STRIPE_PRICE_ID: z.preprocess(emptyStringToUndefined, z.string().startsWith('price_').optional()),
  STRIPE_WEBHOOK_SECRET: z.preprocess(emptyStringToUndefined, z.string().startsWith('whsec_').optional()),
  RESEND_API_KEY: z.preprocess(emptyStringToUndefined, z.string().startsWith('re_').optional()),
  NEXT_PUBLIC_GA_ID: z.preprocess(emptyStringToUndefined, z.string().min(1).optional()),
  NEXT_PUBLIC_POSTHOG_KEY: z.preprocess(emptyStringToUndefined, z.string().min(1).optional()),
  NEXT_PUBLIC_POSTHOG_HOST: z.preprocess(emptyStringToUndefined, z.string().url().optional()),
});

export type Env = z.infer<typeof envSchema>;

function getEnv(): Env {
  const result = envSchema.safeParse(process.env);
  
  if (!result.success) {
    console.warn('Environment variable validation warnings:', result.error.flatten().fieldErrors);
    return {} as Env;
  }
  
  return result.data;
}

export const env = getEnv();
