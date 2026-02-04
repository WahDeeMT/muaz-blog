/**
 * PostCard Component
 * Medium-style post card using ONLY existing design system classes
 * NO NEW VISUAL DESIGN - only data integration
 */

import { Link } from 'react-router-dom'
import type { PostCardData } from '../../types'
import { formatDate } from '../../utils/formatDate'
import { formatReadingTime } from '../../utils/readingTime'
import { formatClaps, formatComments } from '../../utils/formatNumber'
import { useClaps } from '../../features/interactions/useClaps'
import { useBookmark } from '../../features/interactions/useBookmarks'

interface PostCardProps {
    post: PostCardData
}

export function PostCard({ post }: PostCardProps) {
    const { claps, userClaps, handleClap } = useClaps(post.id)
    const { isBookmarked, handleToggle } = useBookmark(post.id)

    return (
        <article className="glass-panel rounded-2xl border border-subtle p-4 transition-all hover:border-accent-yellow/30 lg:p-6">
            <div className="flex gap-4">
                {/* Author Info */}
                <div className="flex items-start gap-2">
                    <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="h-8 w-8 rounded-full border border-subtle"
                    />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                    {/* Author Name & Date */}
                    <div className="flex items-baseline gap-2 text-xs text-secondary">
                        <span className="font-medium text-primary">{post.author.name}</span>
                        <span>·</span>
                        <span>{formatDate(post.publishDate)}</span>
                    </div>

                    {/* Title & Subtitle */}
                    <Link to={`/post/${post.slug}`} className="block space-y-1">
                        <h2 className="text-base font-semibold leading-snug text-primary transition-colors hover:text-accent-yellow lg:text-lg">
                            {post.title}
                        </h2>
                        {post.subtitle && (
                            <p className="text-sm leading-relaxed text-secondary line-clamp-2">{post.subtitle}</p>
                        )}
                    </Link>

                    {/* Tags */}
                    {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                                <Link
                                    key={tag.id}
                                    to={`/feed?tag=${tag.slug}`}
                                    className="rounded-full bg-background-primary px-2 py-0.5 text-[11px] font-medium text-secondary transition-colors hover:bg-accent-yellow/10 hover:text-accent-yellow"
                                >
                                    {tag.name}
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Metadata & Actions */}
                    <div className="flex items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-3 text-xs text-secondary">
                            <span>{formatReadingTime(post.readingTime)}</span>

                            {/* Clap Button */}
                            <button
                                onClick={handleClap}
                                className="flex items-center gap-1 transition-colors hover:text-accent-yellow"
                                title={`${userClaps > 0 ? `You clapped ${userClaps} time${userClaps > 1 ? 's' : ''}` : 'Clap for this story'}`}
                            >
                                <svg className="h-4 w-4" fill={userClaps > 0 ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                                </svg>
                                <span>{formatClaps(claps)}</span>
                            </button>

                            {/* Comments */}
                            {post.comments > 0 && (
                                <Link
                                    to={`/post/${post.slug}#comments`}
                                    className="flex items-center gap-1 transition-colors hover:text-accent-yellow"
                                >
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                    <span>{formatComments(post.comments)}</span>
                                </Link>
                            )}
                        </div>

                        {/* Bookmark Button */}
                        <button
                            onClick={handleToggle}
                            className="transition-colors hover:text-accent-yellow"
                            title={isBookmarked ? 'Remove bookmark' : 'Bookmark this story'}
                        >
                            <svg className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Cover Image (if exists) */}
                {post.coverImage && (
                    <Link to={`/post/${post.slug}`} className="hidden md:block">
                        <img
                            src={post.coverImage}
                            alt={post.title}
                            className="h-24 w-32 rounded-xl border border-subtle object-cover transition-opacity hover:opacity-80 lg:h-28 lg:w-36"
                        />
                    </Link>
                )}
            </div>
        </article>
    )
}
