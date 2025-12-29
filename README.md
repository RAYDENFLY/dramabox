# 🎬 DramaBox Streaming

A modern, responsive streaming website for Indonesian dramas built with Next.js 16, featuring a sleek dark theme and seamless video playback experience.

![DramaBox](https://img.shields.io/badge/DramaBox-Streaming-red?style=for-the-badge&logo=netflix&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🎥 Core Features
- **Modern UI/UX**: Sleek dark theme with gradient backgrounds and smooth animations
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Video Player**: Custom video player with progress tracking and auto-next functionality
- **Episode Navigation**: Previous/Next buttons with visual countdown for auto-advance
- **Search Functionality**: Real-time search across all dramas
- **Watchlist**: Save and manage your favorite dramas
- **Continue Watching**: Resume playback from where you left off

### 📱 Pages & Components
- **Dashboard**: Browse latest, trending, and categorized content
- **Film Details**: Comprehensive film information with episode list
- **Video Player**: Immersive watching experience with episode sidebar
- **Watchlist**: Personal collection management
- **Search Results**: Advanced search with filtering

### 🔧 Technical Features
- **Server-Side Rendering**: Fast loading with Next.js App Router
- **API Integration**: Seamless integration with DramaBox API
- **Image Optimization**: Next.js Image component with remote patterns
- **TypeScript**: Full type safety throughout the application
- **Error Handling**: Graceful fallbacks for missing data
- **SEO Optimized**: Meta tags and structured data

## 🚀 Tech Stack

- **Framework**: Next.js 16.1.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **API**: DramaBox REST API
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dramabox-streaming.git
   cd dramabox-streaming
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   API_BASE_URL=https://dramabox.sansekai.my.id/api
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Navigation
- **Home**: Browse featured dramas and categories
- **Search**: Find specific dramas by title
- **Watchlist**: Manage your saved dramas
- **Film Details**: View episodes and add to watchlist
- **Video Player**: Watch episodes with full-screen experience

### Video Player Features
- **Auto-Next**: Automatically advances to next episode
- **Progress Tracking**: Saves watching progress
- **Episode Navigation**: Previous/Next episode buttons
- **Countdown**: Visual countdown before auto-advance
- **Episode List**: Sidebar with all episodes for quick navigation

### Keyboard Shortcuts
- `Space`: Play/Pause
- `←/→`: Previous/Next episode
- `F`: Fullscreen toggle

## 🔌 API Integration

The application integrates with the DramaBox API:

### Endpoints Used
- `GET /dramabox/vip` - VIP content
- `GET /dramabox/dubindo` - Dubbed Indonesian content
- `GET /dramabox/latest` - Latest uploads
- `GET /dramabox/trending` - Trending content
- `GET /dramabox/foryou` - Personalized recommendations
- `GET /dramabox/search` - Search functionality
- `GET /dramabox/detail` - Film details
- `GET /dramabox/allepisode` - Episode list

### Data Structure
```typescript
interface Film {
  bookId: string;
  bookName: string;
  cover: string;
  chapterCount: number;
  introduction: string;
  tags: string[];
  playCount?: string;
}

interface Episode {
  chapterId: string;
  chapterName: string;
  chapterIndex: number;
  url?: string;
}
```

## 🏗️ Project Structure

```
dramabox/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Dashboard/Home page
│   ├── video/[id]/        # Film details page
│   ├── watch/[videoId]/   # Video player pages
│   ├── watchlist/         # Watchlist page
│   └── search/            # Search results page
├── components/            # Reusable components
│   ├── FilmCard.tsx      # Film card component
│   ├── Header.tsx        # Navigation header
│   ├── VideoPlayer.tsx   # Custom video player
│   └── AddToWatchlistButton.tsx
├── lib/                   # Utilities and API
│   ├── api.ts            # API functions
│   └── utils.ts          # Helper functions
├── public/                # Static assets
└── styles/               # Global styles
```

## 🚀 Deployment

### Vercel (Recommended)
1. **Connect Repository**
   - Import your GitHub repository to Vercel
   - Vercel will automatically detect Next.js settings

2. **Environment Variables**
   - Add `API_BASE_URL` in Vercel dashboard

3. **Deploy**
   - Push to main branch or deploy manually
   - Your site will be live at `your-project.vercel.app`

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use TypeScript for all new code
- Follow ESLint configuration
- Write descriptive commit messages
- Test on multiple devices/browsers

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🐛 Known Issues & Limitations

- Some videos may not be available due to regional restrictions
- API rate limiting may affect performance during peak hours
- Mobile video playback optimization needed for older devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [DramaBox API](https://dramabox.sansekai.my.id) for content
- [Next.js](https://nextjs.org) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Heroicons](https://heroicons.com) for icons

## 📞 Support

If you have any questions or need help:

- Create an issue on GitHub
- Check the [API Documentation](api.md) for technical details
- Review the [Next.js Documentation](https://nextjs.org/docs) for framework-specific questions

