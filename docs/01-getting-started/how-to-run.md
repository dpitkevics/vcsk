# How to Run Your Project

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- Cursor IDE (recommended) or any code editor

## Initial Setup

1. **Navigate to your project**
   ```bash
   cd /path/to/your-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy `.env.local` and fill in your API keys:
   ```bash
   cp .env.local .env.local
   # Edit .env.local with your actual keys
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Visit `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- -p 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors?**
Run `npm run type-check` to see detailed errors.

