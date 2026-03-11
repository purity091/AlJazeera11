# JazeeraCard AI - Professional News Card Designer

A professional news card design tool powered by AI.

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the Vite configuration
6. Click "Deploy"

### Environment Variables

If you want to use the AI features, add this environment variable in Vercel:

- `GEMINI_API_KEY` - Your Google Gemini API key

You can add it in Vercel dashboard under Project Settings > Environment Variables.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

The output will be in the `dist` folder.

## Project Structure

```
├── src/
│   ├── App.tsx              # Main application component
│   ├── index.tsx            # Entry point
│   ├── index.css            # Global styles
│   ├── types.ts             # TypeScript types
│   ├── components/
│   │   └── NewsCard.tsx     # News card component
│   └── services/
│       └── geminiService.ts # AI service
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── vercel.json              # Vercel configuration
└── package.json
```

## License

MIT
