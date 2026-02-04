/**
 * Post Store - Zustand
 * Global state management for posts and user interactions
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Post, PostInteractions } from '../types'
import { mockPosts } from '../services/mockPosts'

interface PostStore {
    posts: Post[]
    interactions: Record<string, PostInteractions>

    // Actions
    getPosts: () => Post[]
    getPostBySlug: (slug: string) => Post | undefined
    toggleBookmark: (postId: string) => void
    addClap: (postId: string) => void
    getInteractions: (postId: string) => PostInteractions
}

export const usePostStore = create<PostStore>()(
    persist(
        (set, get) => ({
            posts: mockPosts,
            interactions: {},

            getPosts: () => get().posts,

            getPostBySlug: (slug: string) => {
                return get().posts.find((post) => post.slug === slug)
            },

            toggleBookmark: (postId: string) => {
                set((state) => {
                    const currentInteractions = state.interactions[postId] || {
                        claps: 0,
                        userClaps: 0,
                        comments: 0,
                        isBookmarked: false,
                    }

                    return {
                        interactions: {
                            ...state.interactions,
                            [postId]: {
                                ...currentInteractions,
                                isBookmarked: !currentInteractions.isBookmarked,
                            },
                        },
                        posts: state.posts.map((post) =>
                            post.id === postId ? { ...post, isBookmarked: !post.isBookmarked } : post
                        ),
                    }
                })
            },

            addClap: (postId: string) => {
                set((state) => {
                    const currentInteractions = state.interactions[postId] || {
                        claps: 0,
                        userClaps: 0,
                        comments: 0,
                        isBookmarked: false,
                    }

                    // Max 50 claps per user
                    if (currentInteractions.userClaps >= 50) {
                        return state
                    }

                    const newUserClaps = currentInteractions.userClaps + 1

                    return {
                        interactions: {
                            ...state.interactions,
                            [postId]: {
                                ...currentInteractions,
                                userClaps: newUserClaps,
                                claps: currentInteractions.claps + 1,
                            },
                        },
                        posts: state.posts.map((post) =>
                            post.id === postId
                                ? {
                                    ...post,
                                    claps: post.claps + 1,
                                    userClaps: newUserClaps,
                                }
                                : post
                        ),
                    }
                })
            },

            getInteractions: (postId: string) => {
                const interactions = get().interactions[postId]
                if (interactions) return interactions

                const post = get().posts.find((p) => p.id === postId)
                return {
                    claps: post?.claps || 0,
                    userClaps: post?.userClaps || 0,
                    comments: post?.comments || 0,
                    isBookmarked: post?.isBookmarked || false,
                }
            },
        }),
        {
            name: 'post-storage',
            partialize: (state) => ({ interactions: state.interactions }),
        }
    )
)
