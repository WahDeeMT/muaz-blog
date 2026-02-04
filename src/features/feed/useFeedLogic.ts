/**
 * Feed Logic Hook
 * Manage feed state, filtering, and sorting
 */

import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePostStore } from '../../store/usePostStore'
import { useUserStore } from '../../store/useUserStore'

export type FeedTab = 'for-you' | 'following'
export type SortBy = 'latest' | 'trending'

export function useFeedLogic() {
    const [searchParams] = useSearchParams()
    const tab = (searchParams.get('tab') as FeedTab) || 'for-you'

    const { getPosts } = usePostStore()
    const { followingAuthors, followingTags } = useUserStore()
    const [sortBy, setSortBy] = useState<SortBy>('latest')

    const allPosts = getPosts()

    const filteredPosts = useMemo(() => {
        let posts = allPosts

        // Filter by tab
        if (tab === 'following') {
            posts = posts.filter(
                (post) =>
                    followingAuthors.includes(post.author.id) ||
                    post.tags.some((tag) => followingTags.includes(tag.id))
            )
        }

        // Sort
        if (sortBy === 'latest') {
            posts = [...posts].sort(
                (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
            )
        } else if (sortBy === 'trending') {
            posts = [...posts].sort((a, b) => {
                const scoreA = a.claps * 0.6 + a.comments * 0.3 + (a.views || 0) * 0.1
                const scoreB = b.claps * 0.6 + b.comments * 0.3 + (b.views || 0) * 0.1
                return scoreB - scoreA
            })
        }

        return posts
    }, [allPosts, tab, sortBy, followingAuthors, followingTags])

    return {
        posts: filteredPosts,
        tab,
        sortBy,
        setSortBy,
        hasFollowing: followingAuthors.length > 0 || followingTags.length > 0,
    }
}
