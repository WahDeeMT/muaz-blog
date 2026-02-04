/**
 * User Store - Zustand
 * Global state for user preferences and following
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserStore {
    followingAuthors: string[]
    followingTags: string[]
    readingHistory: string[]

    // Actions
    toggleFollowAuthor: (authorId: string) => void
    toggleFollowTag: (tagId: string) => void
    addToReadingHistory: (postId: string) => void
    isFollowingAuthor: (authorId: string) => boolean
    isFollowingTag: (tagId: string) => boolean
}

export const useUserStore = create<UserStore>()(
    persist(
        (set, get) => ({
            followingAuthors: [],
            followingTags: [],
            readingHistory: [],

            toggleFollowAuthor: (authorId: string) => {
                set((state) => ({
                    followingAuthors: state.followingAuthors.includes(authorId)
                        ? state.followingAuthors.filter((id) => id !== authorId)
                        : [...state.followingAuthors, authorId],
                }))
            },

            toggleFollowTag: (tagId: string) => {
                set((state) => ({
                    followingTags: state.followingTags.includes(tagId)
                        ? state.followingTags.filter((id) => id !== tagId)
                        : [...state.followingTags, tagId],
                }))
            },

            addToReadingHistory: (postId: string) => {
                set((state) => {
                    if (state.readingHistory.includes(postId)) return state
                    return {
                        readingHistory: [postId, ...state.readingHistory].slice(0, 50), // Keep last 50
                    }
                })
            },

            isFollowingAuthor: (authorId: string) => {
                return get().followingAuthors.includes(authorId)
            },

            isFollowingTag: (tagId: string) => {
                return get().followingTags.includes(tagId)
            },
        }),
        {
            name: 'user-storage',
        }
    )
)
