/**
 * Mock Authors Data
 * Sample author profiles for "Who to Follow" and post attribution
 */

import type { AuthorProfile, AuthorCardData } from '../types'

export const mockAuthors: AuthorProfile[] = [
    {
        id: '1',
        name: 'Sarah Chen',
        username: 'sarahchen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        bio: 'Software engineer at Google. Writing about React, TypeScript, and web performance.',
        location: 'San Francisco, CA',
        followersCount: 12500,
        followingCount: 342,
        postsCount: 87,
        totalClaps: 45600,
    },
    {
        id: '2',
        name: 'Alex Rivera',
        username: 'alexrivera',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        bio: 'Full-stack developer. Passionate about clean code and developer experience.',
        location: 'Austin, TX',
        followersCount: 8900,
        followingCount: 198,
        postsCount: 56,
        totalClaps: 28900,
    },
    {
        id: '3',
        name: 'Maya Patel',
        username: 'mayapatel',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
        bio: 'AI researcher and tech writer. Exploring the intersection of ML and ethics.',
        location: 'London, UK',
        followersCount: 15200,
        followingCount: 267,
        postsCount: 92,
        totalClaps: 67800,
    },
    {
        id: '4',
        name: 'Jordan Kim',
        username: 'jordankim',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
        bio: 'Product designer turned developer. Building beautiful, accessible web experiences.',
        location: 'Seattle, WA',
        followersCount: 6700,
        followingCount: 145,
        postsCount: 43,
        totalClaps: 19400,
    },
    {
        id: '5',
        name: 'Marcus Johnson',
        username: 'marcusj',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
        bio: 'Tech lead at startup. Sharing lessons learned from scaling applications.',
        location: 'New York, NY',
        followersCount: 10300,
        followingCount: 289,
        postsCount: 71,
        totalClaps: 38200,
    },
    {
        id: '6',
        name: 'Lena Kowalski',
        username: 'lenakowalski',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lena',
        bio: 'DevOps engineer. Writing about cloud infrastructure and automation.',
        location: 'Berlin, Germany',
        followersCount: 7800,
        followingCount: 176,
        postsCount: 49,
        totalClaps: 24100,
    },
]

export const whoToFollow: AuthorCardData[] = mockAuthors.slice(0, 5).map((author) => ({
    id: author.id,
    name: author.name,
    username: author.username,
    avatar: author.avatar,
    bio: author.bio,
    followersCount: author.followersCount,
    isFollowing: false,
}))
