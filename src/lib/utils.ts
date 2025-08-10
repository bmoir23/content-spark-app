import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim('-')
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function extractHashtags(text: string): string[] {
  const hashtagRegex = /#[a-zA-Z0-9_]+/g
  return text.match(hashtagRegex) || []
}

export function generateHashtags(topic: string, count: number = 5): string[] {
  const baseHashtags = [
    '#AI', '#Tech', '#Innovation', '#Digital', '#Future',
    '#Content', '#Marketing', '#Social', '#Trending', '#Viral'
  ]
  
  const topicWords = topic.toLowerCase().split(' ')
  const topicHashtags = topicWords.map(word => `#${word.charAt(0).toUpperCase() + word.slice(1)}`)
  
  return [...topicHashtags, ...baseHashtags].slice(0, count)
}