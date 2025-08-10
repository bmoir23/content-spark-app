import { NextRequest, NextResponse } from 'next/server'
import * as cheerio from 'cheerio'
import puppeteer from 'puppeteer'

export async function POST(request: NextRequest) {
  try {
    const { url, type = 'content', format = 'json' } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    let result: any = {}

    switch (type) {
      case 'content':
        result = await scrapeContent(url)
        break
      case 'images':
        result = await scrapeImages(url)
        break
      case 'metadata':
        result = await scrapeMetadata(url)
        break
      case 'full':
        result = await scrapeFullPage(url)
        break
      default:
        result = await scrapeContent(url)
    }

    // Format the result based on requested format
    if (format === 'markdown') {
      result.content = convertToMarkdown(result)
    } else if (format === 'text') {
      result.content = extractPlainText(result)
    }

    return NextResponse.json({
      success: true,
      data: result,
      scrapedAt: new Date().toISOString(),
      url
    })
  } catch (error) {
    console.error('Scraping error:', error)
    return NextResponse.json(
      { error: 'Failed to scrape content' },
      { status: 500 }
    )
  }
}

async function scrapeContent(url: string) {
  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  
  try {
    await page.goto(url, { waitUntil: 'networkidle2' })
    
    const content = await page.evaluate(() => {
      // Remove script and style elements
      const scripts = document.querySelectorAll('script, style')
      scripts.forEach(el => el.remove())
      
      // Extract main content
      const mainContent = document.querySelector('main') || 
                         document.querySelector('article') || 
                         document.querySelector('.content') ||
                         document.body
      
      return {
        title: document.title,
        headings: Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.textContent?.trim()),
        paragraphs: Array.from(document.querySelectorAll('p')).map(p => p.textContent?.trim()).filter(Boolean),
        links: Array.from(document.querySelectorAll('a[href]')).map(a => ({
          text: a.textContent?.trim(),
          href: a.getAttribute('href')
        })),
        mainText: mainContent?.textContent?.trim()
      }
    })
    
    return content
  } finally {
    await browser.close()
  }
}

async function scrapeImages(url: string) {
  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  
  try {
    await page.goto(url, { waitUntil: 'networkidle2' })
    
    const images = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.src,
        alt: img.alt,
        width: img.width,
        height: img.height
      }))
    })
    
    return { images }
  } finally {
    await browser.close()
  }
}

async function scrapeMetadata(url: string) {
  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  
  try {
    await page.goto(url, { waitUntil: 'networkidle2' })
    
    const metadata = await page.evaluate(() => {
      const getMeta = (name: string) => {
        const meta = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)
        return meta?.getAttribute('content') || ''
      }
      
      return {
        title: document.title,
        description: getMeta('description') || getMeta('og:description'),
        keywords: getMeta('keywords'),
        author: getMeta('author'),
        ogTitle: getMeta('og:title'),
        ogDescription: getMeta('og:description'),
        ogImage: getMeta('og:image'),
        twitterCard: getMeta('twitter:card'),
        twitterTitle: getMeta('twitter:title'),
        twitterDescription: getMeta('twitter:description'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href')
      }
    })
    
    return metadata
  } finally {
    await browser.close()
  }
}

async function scrapeFullPage(url: string) {
  const content = await scrapeContent(url)
  const images = await scrapeImages(url)
  const metadata = await scrapeMetadata(url)
  
  return {
    ...content,
    ...images,
    metadata
  }
}

function convertToMarkdown(data: any): string {
  let markdown = `# ${data.title}\n\n`
  
  if (data.metadata?.description) {
    markdown += `${data.metadata.description}\n\n`
  }
  
  if (data.headings) {
    data.headings.forEach((heading: string) => {
      if (heading) markdown += `## ${heading}\n\n`
    })
  }
  
  if (data.paragraphs) {
    data.paragraphs.forEach((paragraph: string) => {
      if (paragraph) markdown += `${paragraph}\n\n`
    })
  }
  
  return markdown
}

function extractPlainText(data: any): string {
  let text = data.title ? `${data.title}\n\n` : ''
  
  if (data.mainText) {
    text += data.mainText
  } else if (data.paragraphs) {
    text += data.paragraphs.join('\n\n')
  }
  
  return text
}