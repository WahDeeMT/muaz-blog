/**
 * User Interaction Type Definitions
 * Claps, bookmarks, comments, and reading progress
 */

export interface ClapInteraction {
    postId: string
    userId: string
    count: number // 1-50
    timestamp: string
}

export interface BookmarkInteraction {
    postId: string
    userId: string
    timestamp: string
    collections?: string[] // bookmark collections/lists
}

export interface Comment {
    id: string
    postId: string
    author: {
        id: string
        name: string
        avatar: string
    }
    content: string
    timestamp: string
    claps: number
    replies?: Comment[]
    parentId?: string
}

export interface ReadingProgress {
    postId: string
    userId: string
    progress: number // 0-100 percentage
    lastReadAt: string
}

export interface PostInteractions {
    claps: number
    userClaps: number // Current user's claps (0-50)
    comments: number
    isBookmarked: boolean
    readingProgress?: number
}
