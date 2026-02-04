/**
 * Mock Tags Data
 * Sample tags/topics for the platform
 */

import type { Tag, TrendingTopic } from '../types'

export const mockTags: Tag[] = [
    { id: '1', name: 'JavaScript', slug: 'javascript', followersCount: 125000, postsCount: 8500 },
    { id: '2', name: 'React', slug: 'react', followersCount: 98000, postsCount: 6200 },
    { id: '3', name: 'TypeScript', slug: 'typescript', followersCount: 87000, postsCount: 5100 },
    { id: '4', name: 'Web Development', slug: 'web-development', followersCount: 156000, postsCount: 12000 },
    { id: '5', name: 'Programming', slug: 'programming', followersCount: 234000, postsCount: 18500 },
    { id: '6', name: 'Software Engineering', slug: 'software-engineering', followersCount: 178000, postsCount: 9800 },
    { id: '7', name: 'AI & Machine Learning', slug: 'ai-ml', followersCount: 145000, postsCount: 7200 },
    { id: '8', name: 'Design', slug: 'design', followersCount: 92000, postsCount: 6800 },
    { id: '9', name: 'Productivity', slug: 'productivity', followersCount: 67000, postsCount: 4500 },
    { id: '10', name: 'Career', slug: 'career', followersCount: 89000, postsCount: 5600 },
]

export const trendingTopics: TrendingTopic[] = [
    {
        ...mockTags[0],
        trendingScore: 95,
        recentPostsCount: 142,
    },
    {
        ...mockTags[1],
        trendingScore: 88,
        recentPostsCount: 98,
    },
    {
        ...mockTags[6],
        trendingScore: 92,
        recentPostsCount: 156,
    },
    {
        ...mockTags[2],
        trendingScore: 76,
        recentPostsCount: 67,
    },
    {
        ...mockTags[9],
        trendingScore: 71,
        recentPostsCount: 54,
    },
]

export const recommendedTopics = mockTags.slice(0, 7)
