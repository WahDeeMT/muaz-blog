/**
 * Bookmarks Interaction Hook
 * Handle bookmark toggle with optimistic updates
 */

import { useCallback } from 'react'
import { usePostStore } from '../../store/usePostStore'

export function useBookmark(postId: string) {
    const { toggleBookmark, getInteractions } = usePostStore()
    const interactions = getInteractions(postId)

    const handleToggle = useCallback(() => {
        toggleBookmark(postId)
    }, [postId, toggleBookmark])

    return {
        isBookmarked: interactions.isBookmarked,
        handleToggle,
    }
}
