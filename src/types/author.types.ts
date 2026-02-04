/**
 * Author and User Type Definitions
 */

export interface AuthorProfile {
    id: string
    name: string
    username: string
    avatar: string
    bio?: string
    location?: string
    website?: string

    // Social stats
    followersCount: number
    followingCount: number
    postsCount: number

    // Engagement
    totalClaps?: number

    // User relationship (client-side)
    isFollowing?: boolean
}

export interface AuthorCardData {
    id: string
    name: string
    username: string
    avatar: string
    bio?: string
    followersCount: number
    isFollowing?: boolean
}

export interface CurrentUser extends AuthorProfile {
    email: string
    bookmarkedPosts: string[] // post IDs
    followingAuthors: string[] // author IDs
    followingTags: string[] // tag IDs
    readingHistory: string[] // post IDs
    preferences: UserPreferences
}

export interface UserPreferences {
    emailNotifications: boolean
    recommendationsEnabled: boolean
    theme?: 'dark' | 'light'
}
