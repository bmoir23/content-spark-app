import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { topic, platform, count = 10, style = 'mixed' } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const hashtags = await generateHashtags(topic, platform, count, style)
    
    return NextResponse.json({
      success: true,
      data: {
        hashtags,
        topic,
        platform,
        style,
        generatedAt: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Hashtag generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate hashtags' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const platform = searchParams.get('platform') || 'instagram'
    const category = searchParams.get('category') || 'general'
    
    const trendingHashtags = await getTrendingHashtags(platform, category)
    
    return NextResponse.json({
      success: true,
      data: {
        trending: trendingHashtags,
        platform,
        category,
        lastUpdated: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Trending hashtags error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch trending hashtags' },
      { status: 500 }
    )
  }
}

async function generateHashtags(
  topic: string, 
  platform: string = 'instagram', 
  count: number = 10, 
  style: string = 'mixed'
): Promise<string[]> {
  
  // Clean and process the topic
  const cleanTopic = topic.toLowerCase().trim()
  const topicWords = cleanTopic.split(/\s+/).filter(word => word.length > 2)
  
  let hashtags: string[] = []
  
  // Generate topic-specific hashtags
  hashtags.push(...generateTopicHashtags(topicWords))
  
  // Add platform-specific hashtags
  hashtags.push(...getPlatformHashtags(platform))
  
  // Add style-specific hashtags
  hashtags.push(...getStyleHashtags(style, cleanTopic))
  
  // Add trending/popular hashtags
  hashtags.push(...getTrendingForTopic(cleanTopic, platform))
  
  // Add niche/long-tail hashtags
  hashtags.push(...getNicheHashtags(topicWords, platform))
  
  // Remove duplicates and format
  const uniqueHashtags = [...new Set(hashtags)]
    .map(tag => formatHashtag(tag))
    .filter(tag => tag.length > 1 && tag.length <= 100) // Instagram limit
  
  // Sort by relevance and popularity
  const sortedHashtags = sortHashtagsByRelevance(uniqueHashtags, cleanTopic, platform)
  
  return sortedHashtags.slice(0, count)
}

function generateTopicHashtags(words: string[]): string[] {
  const hashtags: string[] = []
  
  // Single word hashtags
  words.forEach(word => {
    hashtags.push(word)
    hashtags.push(word + 's') // plural
    hashtags.push(word + 'ing') // gerund
  })
  
  // Compound hashtags
  if (words.length > 1) {
    hashtags.push(words.join(''))
    hashtags.push(words.slice(0, 2).join(''))
  }
  
  // Topic variations
  words.forEach(word => {
    hashtags.push(`${word}tips`)
    hashtags.push(`${word}guide`)
    hashtags.push(`${word}life`)
    hashtags.push(`${word}love`)
    hashtags.push(`daily${word}`)
    hashtags.push(`${word}community`)
  })
  
  return hashtags
}

function getPlatformHashtags(platform: string): string[] {
  const platformHashtags: { [key: string]: string[] } = {
    instagram: [
      'instagram', 'insta', 'ig', 'instadaily', 'instagood', 'instamood',
      'photooftheday', 'picoftheday', 'instapic', 'instaphoto', 'follow',
      'like4like', 'followme', 'instagramhub', 'instafamous', 'viral'
    ],
    tiktok: [
      'tiktok', 'fyp', 'foryou', 'foryoupage', 'viral', 'trending',
      'tiktokviral', 'tiktokdance', 'tiktokfamous', 'tiktoker', 'trend',
      'challenge', 'duet', 'tiktokmemes', 'tiktokfun', 'explore'
    ],
    twitter: [
      'twitter', 'tweet', 'trending', 'viral', 'breaking', 'news',
      'discussion', 'thread', 'retweet', 'twitterverse', 'socialmedia',
      'engagement', 'conversation', 'community', 'influence', 'share'
    ],
    linkedin: [
      'linkedin', 'professional', 'business', 'career', 'networking',
      'leadership', 'industry', 'corporate', 'workplace', 'success',
      'growth', 'development', 'strategy', 'innovation', 'expertise'
    ],
    youtube: [
      'youtube', 'youtuber', 'video', 'content', 'creator', 'subscribe',
      'channel', 'vlog', 'tutorial', 'review', 'entertainment', 'education',
      'streaming', 'viral', 'trending', 'watch'
    ],
    facebook: [
      'facebook', 'social', 'community', 'share', 'connect', 'friends',
      'family', 'memories', 'moments', 'life', 'updates', 'news',
      'discussion', 'group', 'page', 'engagement'
    ]
  }
  
  return platformHashtags[platform] || platformHashtags.instagram
}

function getStyleHashtags(style: string, topic: string): string[] {
  const styleHashtags: { [key: string]: string[] } = {
    professional: [
      'business', 'professional', 'corporate', 'industry', 'expert',
      'leadership', 'strategy', 'growth', 'success', 'innovation'
    ],
    casual: [
      'life', 'daily', 'everyday', 'simple', 'easy', 'fun', 'chill',
      'relax', 'lifestyle', 'mood', 'vibes', 'authentic', 'real'
    ],
    trendy: [
      'trending', 'viral', 'hot', 'popular', 'latest', 'new', 'fresh',
      'cool', 'awesome', 'amazing', 'incredible', 'stunning', 'wow'
    ],
    educational: [
      'learn', 'education', 'tutorial', 'howto', 'guide', 'tips',
      'knowledge', 'study', 'teaching', 'training', 'skills', 'development'
    ],
    inspirational: [
      'motivation', 'inspiration', 'success', 'goals', 'dreams',
      'achievement', 'mindset', 'positive', 'growth', 'transformation'
    ],
    mixed: [
      'amazing', 'awesome', 'love', 'beautiful', 'perfect', 'best',
      'great', 'wonderful', 'incredible', 'fantastic', 'excellent'
    ]
  }
  
  return styleHashtags[style] || styleHashtags.mixed
}

function getTrendingForTopic(topic: string, platform: string): string[] {
  // Mock trending hashtags based on topic
  const trendingMap: { [key: string]: string[] } = {
    'ai': ['AI', 'artificialintelligence', 'machinelearning', 'chatgpt', 'automation', 'tech', 'future'],
    'fitness': ['fitness', 'workout', 'gym', 'health', 'wellness', 'fitlife', 'training'],
    'food': ['food', 'foodie', 'cooking', 'recipe', 'delicious', 'yummy', 'chef'],
    'travel': ['travel', 'wanderlust', 'adventure', 'explore', 'vacation', 'journey', 'discover'],
    'fashion': ['fashion', 'style', 'outfit', 'ootd', 'fashionista', 'trendy', 'chic'],
    'business': ['business', 'entrepreneur', 'startup', 'success', 'growth', 'innovation', 'leadership'],
    'technology': ['tech', 'technology', 'innovation', 'digital', 'software', 'gadgets', 'future']
  }
  
  for (const [key, hashtags] of Object.entries(trendingMap)) {
    if (topic.includes(key)) {
      return hashtags
    }
  }
  
  return ['trending', 'viral', 'popular', 'amazing', 'awesome']
}

function getNicheHashtags(words: string[], platform: string): string[] {
  const niche: string[] = []
  
  words.forEach(word => {
    // Add location-based if applicable
    niche.push(`${word}usa`, `${word}global`, `${word}worldwide`)
    
    // Add time-based
    niche.push(`${word}2024`, `${word}today`, `${word}now`)
    
    // Add community-based
    niche.push(`${word}community`, `${word}lovers`, `${word}fans`)
    
    // Add action-based
    niche.push(`${word}goals`, `${word}journey`, `${word}challenge`)
  })
  
  return niche
}

function formatHashtag(tag: string): string {
  // Remove special characters and spaces
  const cleaned = tag.replace(/[^a-zA-Z0-9]/g, '')
  
  // Ensure it starts with a letter
  if (!/^[a-zA-Z]/.test(cleaned)) {
    return ''
  }
  
  return cleaned.toLowerCase()
}

function sortHashtagsByRelevance(hashtags: string[], topic: string, platform: string): string[] {
  const topicWords = topic.toLowerCase().split(/\s+/)
  
  return hashtags.sort((a, b) => {
    let scoreA = 0
    let scoreB = 0
    
    // Higher score for hashtags that contain topic words
    topicWords.forEach(word => {
      if (a.includes(word)) scoreA += 10
      if (b.includes(word)) scoreB += 10
    })
    
    // Higher score for shorter hashtags (more likely to be popular)
    scoreA += Math.max(0, 20 - a.length)
    scoreB += Math.max(0, 20 - b.length)
    
    // Platform-specific scoring
    const platformBonus = getPlatformHashtags(platform)
    if (platformBonus.includes(a)) scoreA += 5
    if (platformBonus.includes(b)) scoreB += 5
    
    return scoreB - scoreA
  })
}

async function getTrendingHashtags(platform: string, category: string): Promise<string[]> {
  // Mock trending hashtags by platform and category
  const trending: { [key: string]: { [key: string]: string[] } } = {
    instagram: {
      general: ['love', 'instagood', 'photooftheday', 'fashion', 'beautiful', 'happy', 'cute', 'tbt', 'like4like', 'followme'],
      fitness: ['fitness', 'gym', 'workout', 'fitfam', 'health', 'motivation', 'bodybuilding', 'training', 'fitlife', 'wellness'],
      food: ['food', 'foodie', 'yummy', 'delicious', 'instafood', 'cooking', 'recipe', 'chef', 'foodporn', 'tasty'],
      travel: ['travel', 'wanderlust', 'adventure', 'vacation', 'explore', 'nature', 'photography', 'beautiful', 'trip', 'journey']
    },
    tiktok: {
      general: ['fyp', 'viral', 'trending', 'foryou', 'tiktokviral', 'trend', 'challenge', 'duet', 'comedy', 'entertainment'],
      dance: ['dance', 'dancing', 'choreography', 'dancer', 'moves', 'rhythm', 'music', 'performance', 'talent', 'skill'],
      comedy: ['funny', 'comedy', 'humor', 'laugh', 'meme', 'joke', 'hilarious', 'entertainment', 'fun', 'lol']
    },
    linkedin: {
      general: ['business', 'professional', 'career', 'networking', 'leadership', 'success', 'growth', 'innovation', 'strategy', 'development'],
      tech: ['technology', 'AI', 'innovation', 'digital', 'software', 'startup', 'tech', 'automation', 'future', 'disruption']
    }
  }
  
  const platformTrending = trending[platform] || trending.instagram
  return platformTrending[category] || platformTrending.general
}