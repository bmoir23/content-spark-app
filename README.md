# Shrtr App - AI-Powered Content Generation & Web Scraping Platform

A comprehensive web scraping and content generation application built with Next.js, Shadcn UI, Cloudflare AI, and Workers. This platform helps you discover trends, generate content, create hashtags, and manage content across multiple social media platforms.

## 🚀 Features

### 🔍 Web Scraping
- **Smart Content Extraction**: Extract text, images, and metadata from any URL
- **Multiple Output Formats**: JSON, Markdown, or plain text
- **Browser Rendering**: Full JavaScript support with Puppeteer
- **Metadata Analysis**: Automatic extraction of author, publish date, tags, and reading time

### 🤖 AI Content Generation
- **Platform Optimization**: Content tailored for Instagram, TikTok, Twitter, LinkedIn, Facebook, YouTube, and blogs
- **Multiple Content Types**: Text posts, image captions, video descriptions, carousels, stories, and articles
- **Tone Customization**: Professional, casual, friendly, authoritative, or humorous
- **Length Control**: Short, medium, or long-form content
- **Cloudflare AI Integration**: Powered by Cloudflare's AI models

### 📈 Trends Analysis
- **Real-time Trending Topics**: Discover what's trending across platforms
- **Keyword Analysis**: Analyze keyword performance and competition
- **Platform-specific Insights**: Tailored trends for each social media platform
- **Growth Tracking**: Monitor keyword volume and growth patterns

### #️⃣ Hashtag Generation
- **Smart Hashtag Suggestions**: AI-powered hashtag recommendations
- **Platform Optimization**: Hashtags optimized for each platform's algorithm
- **Style Variations**: Professional, casual, trendy, educational, or inspirational
- **Trending Integration**: Includes current trending hashtags
- **Relevance Scoring**: Hashtags ranked by relevance and popularity

### 📅 Content Calendar
- **Scheduling**: Plan and schedule content across platforms
- **Draft Management**: Save and organize content drafts
- **Analytics Integration**: Track performance metrics
- **Bulk Operations**: Manage multiple posts efficiently

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **UI Components**: Shadcn UI, Tailwind CSS, Radix UI
- **AI/ML**: Cloudflare AI, AI Gateway
- **Web Scraping**: Puppeteer, Cheerio
- **Styling**: Tailwind CSS, CSS Variables
- **Forms**: React Hook Form, Zod validation
- **State Management**: TanStack Query
- **Database**: Prisma ORM (configurable)
- **Deployment**: Vercel, Cloudflare Workers

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shrtr-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your configuration:
   ```env
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
   CLOUDFLARE_AI_GATEWAY_URL=your_ai_gateway_url
   DATABASE_URL=your_database_url
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Cloudflare Setup

1. **Get API Token**
   - Go to Cloudflare Dashboard → My Profile → API Tokens
   - Create a token with AI and Workers permissions

2. **Set up AI Gateway**
   - Navigate to AI → AI Gateway in your Cloudflare dashboard
   - Create a new gateway and note the URL

3. **Configure Workers** (Optional)
   - Deploy scraping workers for enhanced performance
   - Set up rate limiting and caching

### Database Setup

1. **Choose your database**
   - PostgreSQL (recommended)
   - MySQL
   - SQLite (development)

2. **Run migrations**
   ```bash
   npx prisma migrate dev
   ```

## 📚 API Documentation

### Web Scraping API

**POST** `/api/scrape`
```json
{
  "url": "https://example.com",
  "format": "json",
  "includeImages": true,
  "includeMetadata": true
}
```

### Content Generation API

**POST** `/api/generate`
```json
{
  "content": "Original content to transform",
  "platform": "instagram",
  "contentType": "text",
  "tone": "casual",
  "length": "medium",
  "includeHashtags": true
}
```

### Trends Analysis API

**GET** `/api/trends?platform=instagram&category=fitness&timeframe=7d`

**POST** `/api/trends`
```json
{
  "keyword": "fitness motivation",
  "platforms": ["instagram", "tiktok"]
}
```

### Hashtag Generation API

**POST** `/api/hashtags`
```json
{
  "topic": "fitness motivation",
  "platform": "instagram",
  "count": 20,
  "style": "mixed"
}
```

**GET** `/api/hashtags?platform=instagram&category=fitness`

## 🎨 UI Components

The application uses Shadcn UI components for a consistent and modern interface:

- **Forms**: Input, Textarea, Select, Label
- **Navigation**: Tabs, Buttons
- **Data Display**: Cards, Badges, Progress
- **Feedback**: Loading states, Error handling

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository**
   - Import your project to Vercel
   - Configure environment variables

2. **Deploy**
   ```bash
   npm run build
   vercel --prod
   ```

### Cloudflare Pages

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Cloudflare Pages**
   - Connect your repository
   - Set build command: `npm run build`
   - Set output directory: `.next`

## 🔒 Security

- **API Rate Limiting**: Configurable rate limits for all endpoints
- **Input Validation**: Zod schemas for all API inputs
- **CORS Configuration**: Proper CORS setup for API endpoints
- **Environment Variables**: Secure handling of sensitive data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include error logs and reproduction steps

## 🗺️ Roadmap

- [ ] **Advanced Analytics**: Detailed performance metrics and insights
- [ ] **Multi-language Support**: Content generation in multiple languages
- [ ] **Team Collaboration**: Multi-user support with role-based permissions
- [ ] **Advanced Scheduling**: Recurring posts and optimal timing suggestions
- [ ] **Content Templates**: Pre-built templates for different industries
- [ ] **API Integrations**: Direct posting to social media platforms
- [ ] **Mobile App**: React Native mobile application
- [ ] **Browser Extension**: Quick content generation from any webpage

---

**Built with ❤️ using Next.js and Cloudflare AI**