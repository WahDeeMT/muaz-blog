/**
 * Medium-style Post Type Definitions
 * Complete data structure for blog posts with all Medium-like features
 */

export type PostStatus = 'draft' | 'published' | 'archived'

export interface Author {
  id: string
  name: string
  username: string
  avatar: string
  bio?: string
  followersCount?: number
  followingCount?: number
}

export interface Tag {
  id: string
  name: string
  slug: string
  followersCount?: number
}

export interface ContentBlock {
  id: string
  type: 'paragraph' | 'heading' | 'image' | 'code' | 'quote' | 'list'
  content: string
  metadata?: Record<string, unknown>
}

export interface Post {
  id: string
  slug: string
  title: string
  subtitle?: string
  coverImage?: string
  
  // Author information
  author: Author
  
  // Publication metadata
  publishDate: string // ISO date string
  updatedDate?: string
  status: PostStatus
  
  // Content
  contentBlocks?: ContentBlock[]
  excerpt?: string // First 150-200 chars for preview
  
  // Engagement metrics
  claps: number
  comments: number
  
  // Reading metrics
  readingTime: number // in minutes
  views?: number
  
  // Categorization
  tags: Tag[]
  
  // User interactions (client-side state)
  isBookmarked?: boolean
  userClaps?: number // How many claps current user gave (0-50)
}

export interface PostCardData {
  id: string
  slug: string
  title: string
  subtitle?: string
  author: {
    name: string
    avatar: string
  }
  publishDate: string
  readingTime: number
  claps: number
  comments: number
  tags: Tag[]
  coverImage?: string
  isBookmarked?: boolean
}

export interface DraftPost extends Omit<Post, 'publishDate' | 'status'> {
  status: 'draft'
  lastSaved?: string
}
