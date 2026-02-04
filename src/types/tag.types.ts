/**
 * Tag and Topic Type Definitions
 */

export interface Tag {
    id: string
    name: string
    slug: string
    description?: string
    followersCount?: number
    postsCount?: number

    // User relationship (client-side)
    isFollowing?: boolean
}

export interface TopicRecommendation {
    tag: Tag
    reason?: 'trending' | 'popular' | 'related' | 'suggested'
    score?: number
}

export interface TrendingTopic extends Tag {
    trendingScore: number
    recentPostsCount: number
}
