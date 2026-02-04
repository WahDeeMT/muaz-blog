/**
 * Recommended Topics Component
 * Tag/topic recommendations for right sidebar
 * Uses ONLY existing design system
 */

import { Link } from 'react-router-dom'
import type { Tag } from '../../types'
import { useUserStore } from '../../store/useUserStore'

interface RecommendedTopicsProps {
    topics: Tag[]
}

export function RecommendedTopics({ topics }: RecommendedTopicsProps) {
    const { toggleFollowTag, isFollowingTag } = useUserStore()

    if (topics.length === 0) return null

    return (
        <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-secondary">
                Recommended topics
            </h3>
            <div className="flex flex-wrap gap-2">
                {topics.map((topic) => {
                    const following = isFollowingTag(topic.id)

                    return (
                        <button
                            key={topic.id}
                            onClick={() => toggleFollowTag(topic.id)}
                            className={[
                                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                                following
                                    ? 'bg-accent-yellow/20 text-accent-yellow hover:bg-accent-yellow/30'
                                    : 'bg-background-primary text-secondary hover:bg-accent-yellow/10 hover:text-accent-yellow',
                            ].join(' ')}
                        >
                            {topic.name}
                        </button>
                    )
                })}
            </div>
            <Link
                to="/topics"
                className="inline-block text-xs font-medium text-accent-yellow transition-colors hover:brightness-110"
            >
                See more topics
            </Link>
        </div>
    )
}
