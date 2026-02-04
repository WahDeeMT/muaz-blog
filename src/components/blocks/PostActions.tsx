/**
 * Post Actions Component
 * Clap, bookmark, and share action buttons
 * Uses ONLY existing design system
 */

import { useClaps } from '../../features/interactions/useClaps'
import { useBookmark } from '../../features/interactions/useBookmarks'
import { formatClaps } from '../../utils/formatNumber'

interface PostActionsProps {
    postId: string
    comments: number
}

export function PostActions({ postId, comments }: PostActionsProps) {
    const { claps, userClaps, handleClap } = useClaps(postId)
    const { isBookmarked, handleToggle } = useBookmark(postId)

    return (
        <div className="glass-panel sticky top-20 flex items-center justify-between gap-4 rounded-2xl border border-subtle p-4">
            <div className="flex items-center gap-4">
                {/* Clap Button */}
                <button
                    onClick={handleClap}
                    className="flex items-center gap-2 transition-colors hover:text-accent-yellow"
                    title={`${userClaps > 0 ? `You clapped ${userClaps} time${userClaps > 1 ? 's' : ''}` : 'Clap for this story'}`}
                >
                    <svg
                        className="h-6 w-6"
                        fill={userClaps > 0 ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
                        />
                    </svg>
                    <span className="text-sm font-medium">{formatClaps(claps)}</span>
                </button>

                {/* Comments Link */}
                <a
                    href="#comments"
                    className="flex items-center gap-2 text-secondary transition-colors hover:text-accent-yellow"
                >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                    </svg>
                    <span className="text-sm font-medium">{comments}</span>
                </a>
            </div>

            <div className="flex items-center gap-3">
                {/* Bookmark Button */}
                <button
                    onClick={handleToggle}
                    className="transition-colors hover:text-accent-yellow"
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark this story'}
                >
                    <svg
                        className="h-6 w-6"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                        />
                    </svg>
                </button>

                {/* Share Button */}
                <button
                    onClick={() => {
                        if (navigator.share) {
                            navigator.share({ url: window.location.href })
                        }
                    }}
                    className="transition-colors hover:text-accent-yellow"
                    title="Share this story"
                >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                    </svg>
                </button>
            </div>
        </div>
    )
}
