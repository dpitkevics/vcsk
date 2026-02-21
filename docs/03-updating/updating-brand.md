# Updating Your Brand

Change colors, fonts, and other brand elements.

## Updating Colors

Edit `src/config/brand.config.ts`:

```typescript
colors: {
  primary: '#YOUR_COLOR',
  accent: '#YOUR_COLOR',
  neutral: '#YOUR_COLOR',
}
```

Then run:
```bash
npm run dev
```

Colors update automatically via CSS variables.

## Updating Typography

Edit `src/config/brand.config.ts`:

```typescript
typography: {
  display: 'Your Display Font',
  body: 'Your Body Font',
  mono: 'Your Mono Font',
}
```

Add fonts to `src/app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
```

## Updating Spacing

Edit `src/styles/brand.css`:

```css
:root {
  --spacing-4: 20px; /* Change from 16px */
}
```

## Updating Shadows

Edit `src/styles/brand.css`:

```css
:root {
  --shadow-md: 0 6px 8px -2px rgb(0 0 0 / 0.1);
}
```

## Best Practices

- Use design tokens, never hardcode values
- Test changes across different components
- Keep contrast ratios accessible (WCAG AA minimum)
- Update both light and dark mode if applicable

