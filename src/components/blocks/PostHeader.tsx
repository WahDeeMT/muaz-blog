/**
 * Post Header Component
 * Display post metadata (author, date, reading time)
 * Uses ONLY existing design system
 */

import { Link } from 'react-router-dom'
import type { Author } from '../../types'
import { formatDateLong } from '../../utils/formatDate'
import { formatReadingTime } from '../../utils/readingTime'

interface PostHeaderProps {
    title: string
    subtitle?: string
    author: Author
    publishDate: string
    readingTime: number
    coverImage?: string
}

export function PostHeader({ title, subtitle, author, publishDate, readingTime, coverImage }: PostHeaderProps) {
    return (
        <header className="space-y-4">
            {/* Title */}
            <div className="space-y-2">
                <h1 className="text-balance text-2xl font-semibold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-lg leading-relaxed text-secondary">{subtitle}</p>
                )}
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3">
                <Link to={`/profile/${author.username}`}>
                    <img
                        src={author.avatar}
                        alt={author.name}
                        className="h-12 w-12 rounded-full border border-subtle transition-opacity hover:opacity-80"
                    />
                </Link>
                <div className="flex-1">
                    <Link
                        to={`/profile/${author.username}`}
                        className="font-semibold text-primary transition-colors hover:text-accent-yellow"
                    >
                        {author.name}
                    </Link>
                    <div className="flex items-center gap-2 text-xs text-secondary">
                        <span>{formatDateLong(publishDate)}</span>
                        <span>·</span>
                        <span>{formatReadingTime(readingTime)}</span>
                    </div>
                </div>
            </div>

            {/* Cover Image */}
            {coverImage && (
                <div className="rounded-2xl border border-subtle overflow-hidden">
                    <img
                        src={coverImage}
                        alt={title}
                        className="w-full h-auto object-cover"
                    />
                </div>
            )}
        </header>
    )
}
