/**
 * Claps Interaction Hook
 * Handle clap interactions with optimistic updates
 */

import { useCallback } from 'react'
import { usePostStore } from '../../store/usePostStore'

export function useClaps(postId: string) {
    const { addClap, getInteractions } = usePostStore()
    const interactions = getInteractions(postId)

    const handleClap = useCallback(() => {
        if (interactions.userClaps >= 50) return
        addClap(postId)
    }, [postId, addClap, interactions.userClaps])

    return {
        claps: interactions.claps,
        userClaps: interactions.userClaps,
        canClap: interactions.userClaps < 50,
        handleClap,
    }
}
