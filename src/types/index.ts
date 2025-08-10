// Content Types
export interface ScrapedContent {
  url: string
  title?: string
  description?: string
  content: string
  images: string[]
  metadata: {
    author?: string
    publishDate?: string
    tags?: string[]
    wordCount: number
    readingTime: number
  }
  scrapedAt: string
}

export interface GeneratedContent {
  id: string
  originalContent?: string
  generatedText: string
  platform: Platform
  contentType: ContentType
  hashtags: string[]
  metadata: {
    wordCount: number
    characterCount: number
    estimatedReach?: number
    optimizationScore?: number
  }
  createdAt: string
}

// Platform Types
export type Platform = 
  | 'instagram' 
  | 'tiktok' 
  | 'twitter' 
  | 'linkedin' 
  | 'facebook' 
  | 'youtube' 
  | 'blog'

export type ContentType = 
  | 'text' 
  | 'image' 
  | 'video' 
  | 'carousel' 
  | 'story' 
  | 'reel' 
  | 'article'

// Trends Types
export interface TrendingTopic {
  id: string
  keyword: string
  platform: Platform
  category: string
  volume: number
  growth: number
  difficulty: number
  relatedKeywords: string[]
  lastUpdated: string
}

export interface TrendAnalysis {
  keyword: string
  platforms: {
    platform: Platform
    volume: number
    growth: number
    competition: 'low' | 'medium' | 'high'
    opportunity: number
  }[]
  suggestions: string[]
  bestPlatforms: Platform[]
  analyzedAt: string
}

// Hashtag Types
export interface HashtagData {
  tag: string
  platform: Platform
  volume: number
  difficulty: number
  engagement: number
  trending: boolean
  relatedTags: string[]
}

export interface HashtagSuggestion {
  hashtags: string[]
  topic: string
  platform: Platform
  style: 'professional' | 'casual' | 'trendy' | 'educational' | 'inspirational' | 'mixed'
  generatedAt: string
}

// Content Calendar Types
export interface ContentCalendarItem {
  id: string
  title: string
  content: string
  platform: Platform
  contentType: ContentType
  scheduledDate: string
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  hashtags: string[]
  media?: {
    type: 'image' | 'video'
    url: string
    alt?: string
  }[]
  analytics?: {
    views?: number
    likes?: number
    shares?: number
    comments?: number
    engagement?: number
  }
  createdAt: string
  updatedAt: string
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ScrapeRequest {
  url: string
  format?: 'json' | 'markdown' | 'text'
  includeImages?: boolean
  includeMetadata?: boolean
}

export interface GenerateRequest {
  content?: string
  topic?: string
  platform: Platform
  contentType: ContentType
  tone?: 'professional' | 'casual' | 'friendly' | 'authoritative' | 'humorous'
  length?: 'short' | 'medium' | 'long'
  includeHashtags?: boolean
  targetAudience?: string
}

export interface TrendsRequest {
  platform?: Platform
  category?: string
  timeframe?: '24h' | '7d' | '30d' | '90d'
  location?: string
}

export interface HashtagRequest {
  topic: string
  platform: Platform
  count?: number
  style?: 'professional' | 'casual' | 'trendy' | 'educational' | 'inspirational' | 'mixed'
}

// Form Types
export interface ScrapeFormData {
  url: string
  format: 'json' | 'markdown' | 'text'
  includeImages: boolean
  includeMetadata: boolean
}

export interface GenerateFormData {
  content: string
  topic: string
  platform: Platform
  contentType: ContentType
  tone: 'professional' | 'casual' | 'friendly' | 'authoritative' | 'humorous'
  length: 'short' | 'medium' | 'long'
  includeHashtags: boolean
  targetAudience: string
}

export interface TrendsFormData {
  platform: Platform
  category: string
  timeframe: '24h' | '7d' | '30d' | '90d'
  location: string
}

export interface HashtagFormData {
  topic: string
  platform: Platform
  count: number
  style: 'professional' | 'casual' | 'trendy' | 'educational' | 'inspirational' | 'mixed'
}

// Component Props Types
export interface ContentCardProps {
  content: GeneratedContent
  onEdit?: (content: GeneratedContent) => void
  onDelete?: (id: string) => void
  onSchedule?: (content: GeneratedContent) => void
}

export interface TrendCardProps {
  trend: TrendingTopic
  onAnalyze?: (keyword: string) => void
  onUse?: (trend: TrendingTopic) => void
}

export interface CalendarItemProps {
  item: ContentCalendarItem
  onEdit?: (item: ContentCalendarItem) => void
  onDelete?: (id: string) => void
  onPublish?: (id: string) => void
}

// Utility Types
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface FilterParams {
  platform?: Platform
  contentType?: ContentType
  status?: string
  dateFrom?: string
  dateTo?: string
  search?: string
}

export interface AnalyticsData {
  totalContent: number
  publishedContent: number
  scheduledContent: number
  totalViews: number
  totalEngagement: number
  topPerformingPlatforms: {
    platform: Platform
    engagement: number
  }[]
  recentActivity: {
    date: string
    published: number
    engagement: number
  }[]
}

// Error Types
export interface AppError {
  code: string
  message: string
  details?: any
  timestamp: string
}

// Configuration Types
export interface PlatformConfig {
  platform: Platform
  maxLength: number
  maxHashtags: number
  supportedContentTypes: ContentType[]
  features: {
    scheduling: boolean
    analytics: boolean
    hashtags: boolean
    media: boolean
  }
}

export interface AppConfig {
  platforms: PlatformConfig[]
  ai: {
    provider: 'cloudflare' | 'openai' | 'anthropic'
    model: string
    maxTokens: number
  }
  scraping: {
    timeout: number
    userAgent: string
    maxRetries: number
  }
  rateLimit: {
    requests: number
    window: number
  }
}