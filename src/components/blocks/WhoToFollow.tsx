/**
 * Who To Follow Component
 * Author recommendations for right sidebar
 * Uses ONLY existing design system
 */

import type { AuthorCardData } from '../../types'
import { useUserStore } from '../../store/useUserStore'
import { formatNumber } from '../../utils/formatNumber'

interface WhoToFollowProps {
    authors: AuthorCardData[]
}

export function WhoToFollow({ authors }: WhoToFollowProps) {
    const { toggleFollowAuthor, isFollowingAuthor } = useUserStore()

    if (authors.length === 0) return null

    return (
        <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary">Who to follow</h3>
            <div className="space-y-3">
                {authors.map((author) => {
                    const following = isFollowingAuthor(author.id)

                    return (
                        <article key={author.id} className="flex items-start gap-2">
                            <img
                                src={author.avatar}
                                alt={author.name}
                                className="h-8 w-8 rounded-full border border-subtle"
                            />
                            <div className="flex-1 space-y-1">
                                <div>
                                    <p className="text-sm font-semibold text-primary">{author.name}</p>
                                    <p className="text-[11px] text-secondary">
                                        {formatNumber(author.followersCount)} followers
                                    </p>
                                </div>
                                {author.bio && (
                                    <p className="text-xs leading-relaxed text-secondary line-clamp-2">{author.bio}</p>
                                )}
                            </div>
                            <button
                                onClick={() => toggleFollowAuthor(author.id)}
                                className={[
                                    'rounded-full px-3 py-1 text-[11px] font-semibold transition-colors',
                                    following
                                        ? 'border border-subtle bg-background-primary text-secondary hover:border-accent-yellow/70 hover:text-primary'
                                        : 'bg-accent-yellow text-black hover:brightness-105',
                                ].join(' ')}
                            >
                                {following ? 'Following' : 'Follow'}
                            </button>
                        </article>
                    )
                })}
            </div>
        </div>
    )
}
