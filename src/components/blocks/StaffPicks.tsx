/**
 * Staff Picks Component
 * Display curated content recommendations
 * Uses ONLY existing design system
 */

import { Link } from 'react-router-dom'
import type { PostCardData } from '../../types'
import { formatReadingTime } from '../../utils/readingTime'

interface StaffPicksProps {
    posts: PostCardData[]
}

export function StaffPicks({ posts }: StaffPicksProps) {
    if (posts.length === 0) return null

    return (
        <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary">Staff Picks</h3>
            <div className="space-y-4">
                {posts.map((post) => (
                    <article key={post.id} className="space-y-1">
                        <div className="flex items-center gap-2">
                            <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="h-5 w-5 rounded-full border border-subtle"
                            />
                            <span className="text-[11px] font-medium text-secondary">{post.author.name}</span>
                        </div>
                        <Link
                            to={`/post/${post.slug}`}
                            className="block text-sm font-semibold leading-snug text-primary transition-colors hover:text-accent-yellow"
                        >
                            {post.title}
                        </Link>
                        <p className="text-[11px] text-secondary">{formatReadingTime(post.readingTime)}</p>
                    </article>
                ))}
            </div>
        </div>
    )
}
