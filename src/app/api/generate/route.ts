import { NextRequest, NextResponse } from 'next/server'

interface GenerateRequest {
  platform: string
  contentType: string
  topic: string
  tone?: string
  targetAudience?: string
  keywords?: string[]
  maxLength?: number
}

export async function POST(request: NextRequest) {
  try {
    const {
      platform,
      contentType,
      topic,
      tone = 'professional',
      targetAudience = 'general',
      keywords = [],
      maxLength
    }: GenerateRequest = await request.json()

    if (!platform || !contentType || !topic) {
      return NextResponse.json(
        { error: 'Platform, content type, and topic are required' },
        { status: 400 }
      )
    }

    // Generate content using Cloudflare AI
    const generatedContent = await generateContentWithCloudflareAI({
      platform,
      contentType,
      topic,
      tone,
      targetAudience,
      keywords,
      maxLength
    })

    // Generate hashtags
    const hashtags = await generateHashtags(topic, platform)

    // Get platform-specific optimizations
    const optimizations = getPlatformOptimizations(platform, contentType)

    return NextResponse.json({
      success: true,
      data: {
        content: generatedContent,
        hashtags,
        optimizations,
        platform,
        contentType,
        generatedAt: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

async function generateContentWithCloudflareAI(params: GenerateRequest): Promise<string> {
  const {
    platform,
    contentType,
    topic,
    tone,
    targetAudience,
    keywords,
    maxLength
  } = params

  // Build the prompt based on platform and content type
  const prompt = buildPrompt({
    platform,
    contentType,
    topic,
    tone,
    targetAudience,
    keywords,
    maxLength
  })

  try {
    // Use Cloudflare AI Workers API
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/meta/llama-2-7b-chat-int8`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: 'You are an expert social media content creator and copywriter. Generate engaging, platform-optimized content that drives engagement and conversions.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: maxLength || 500,
          temperature: 0.7
        })
      }
    )

    if (!response.ok) {
      throw new Error(`Cloudflare AI API error: ${response.statusText}`)
    }

    const result = await response.json()
    return result.result?.response || 'Failed to generate content'
  } catch (error) {
    console.error('Cloudflare AI error:', error)
    // Fallback to local generation
    return generateFallbackContent(params)
  }
}

function buildPrompt(params: GenerateRequest): string {
  const {
    platform,
    contentType,
    topic,
    tone,
    targetAudience,
    keywords,
    maxLength
  } = params

  let prompt = `Create a ${tone} ${contentType} for ${platform} about "${topic}".\n\n`

  // Platform-specific instructions
  const platformInstructions = {
    linkedin: 'Use professional language, include industry insights, and encourage professional networking.',
    twitter: 'Keep it concise, use trending hashtags, and make it shareable.',
    facebook: 'Create engaging content that encourages comments and shares.',
    instagram: 'Focus on visual storytelling and use relevant hashtags.',
    youtube: 'Create compelling titles and descriptions that improve discoverability.',
    tiktok: 'Use trending sounds/hashtags and create content that encourages participation.',
    blog: 'Create comprehensive, SEO-optimized content with clear structure.'
  }

  prompt += `Platform guidelines: ${platformInstructions[platform as keyof typeof platformInstructions] || 'Create engaging content appropriate for the platform.'}\n\n`

  if (targetAudience !== 'general') {
    prompt += `Target audience: ${targetAudience}\n\n`
  }

  if (keywords.length > 0) {
    prompt += `Include these keywords naturally: ${keywords.join(', ')}\n\n`
  }

  if (maxLength) {
    prompt += `Maximum length: ${maxLength} characters\n\n`
  }

  // Content type specific instructions
  const contentTypeInstructions = {
    text: 'Focus on compelling copy that drives engagement.',
    image: 'Include a detailed image description and caption.',
    video: 'Include video concept, script, and call-to-action.',
    carousel: 'Create a series of connected posts that tell a story.'
  }

  prompt += `Content type: ${contentTypeInstructions[contentType as keyof typeof contentTypeInstructions]}\n\n`
  prompt += 'Generate the content now:'

  return prompt
}

async function generateHashtags(topic: string, platform: string): Promise<string[]> {
  const baseHashtags = {
    linkedin: ['#LinkedIn', '#Professional', '#Business', '#Career', '#Industry'],
    twitter: ['#Twitter', '#Trending', '#Viral', '#Social', '#Tech'],
    facebook: ['#Facebook', '#Community', '#Social', '#Engagement', '#Share'],
    instagram: ['#Instagram', '#Photo', '#Visual', '#Aesthetic', '#Insta'],
    youtube: ['#YouTube', '#Video', '#Content', '#Creator', '#Subscribe'],
    tiktok: ['#TikTok', '#Viral', '#Trending', '#FYP', '#Creative'],
    blog: ['#Blog', '#Content', '#SEO', '#Writing', '#Article']
  }

  const platformHashtags = baseHashtags[platform as keyof typeof baseHashtags] || []
  
  // Generate topic-specific hashtags
  const topicWords = topic.toLowerCase().split(' ')
  const topicHashtags = topicWords
    .filter(word => word.length > 3)
    .map(word => `#${word.charAt(0).toUpperCase() + word.slice(1)}`)
    .slice(0, 3)

  return [...topicHashtags, ...platformHashtags.slice(0, 5)]
}

function getPlatformOptimizations(platform: string, contentType: string) {
  const optimizations = {
    linkedin: {
      bestTimes: ['Tuesday-Thursday 8-10 AM', 'Tuesday-Thursday 12-2 PM'],
      maxLength: contentType === 'text' ? 1300 : 2000,
      tips: ['Use professional tone', 'Include industry insights', 'Tag relevant people']
    },
    twitter: {
      bestTimes: ['Monday-Friday 9 AM-3 PM'],
      maxLength: 280,
      tips: ['Use trending hashtags', 'Keep it concise', 'Include visuals']
    },
    facebook: {
      bestTimes: ['Tuesday-Thursday 1-3 PM'],
      maxLength: 500,
      tips: ['Ask questions', 'Use emojis', 'Encourage sharing']
    },
    instagram: {
      bestTimes: ['Monday-Friday 11 AM-1 PM'],
      maxLength: 2200,
      tips: ['Use high-quality visuals', 'Include 5-10 hashtags', 'Tell a story']
    },
    youtube: {
      bestTimes: ['Saturday-Sunday 9-11 AM'],
      maxLength: 5000,
      tips: ['Compelling thumbnails', 'Clear CTAs', 'Optimize for search']
    },
    tiktok: {
      bestTimes: ['Tuesday-Thursday 6-10 AM'],
      maxLength: 150,
      tips: ['Use trending sounds', 'Quick hook', 'Vertical video']
    },
    blog: {
      bestTimes: ['Tuesday-Thursday 10 AM-12 PM'],
      maxLength: 2000,
      tips: ['SEO optimization', 'Clear headings', 'Internal links']
    }
  }

  return optimizations[platform as keyof typeof optimizations] || {
    bestTimes: ['Monday-Friday 9 AM-5 PM'],
    maxLength: 1000,
    tips: ['Create engaging content', 'Know your audience', 'Be consistent']
  }
}

function generateFallbackContent(params: GenerateRequest): string {
  const { platform, contentType, topic, tone } = params
  
  return `🚀 ${topic}\n\nThis is a ${tone} ${contentType} created for ${platform}. ` +
         `Our AI-powered content generation system creates engaging posts tailored to your specific platform and audience.\n\n` +
         `✨ Key benefits:\n• Platform-optimized content\n• Trending hashtags\n• Engagement-focused copy\n\n` +
         `#ContentGeneration #AI #SocialMedia #${platform.charAt(0).toUpperCase() + platform.slice(1)}`
}