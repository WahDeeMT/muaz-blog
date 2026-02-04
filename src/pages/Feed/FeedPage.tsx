/**
 * Feed Page - Medium-style content feed
 * ONLY logic additions - NO visual design changes
 */

import { useFeedLogic } from '../../features/feed/useFeedLogic'
import { PostCard } from '../../components/cards/PostCard'
import type { PostCardData } from '../../types'

export function FeedPage() {
  const { posts, tab, hasFollowing } = useFeedLogic()

  // Convert posts to PostCardData format
  const postCards: PostCardData[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    subtitle: post.subtitle,
    author: {
      name: post.author.name,
      avatar: post.author.avatar,
    },
    publishDate: post.publishDate,
    readingTime: post.readingTime,
    claps: post.claps,
    comments: post.comments,
    tags: post.tags,
    coverImage: post.coverImage,
    isBookmarked: post.isBookmarked,
  }))

  return (
    <div className="space-y-4">
      <header className="flex items-baseline justify-between gap-2">
        <div>
          <h1 className="text-lg font-semibold text-primary">
            {tab === 'following' ? 'Following' : 'Your feed'}
          </h1>
          <p className="text-xs text-secondary">
            {tab === 'following'
              ? 'Stories from writers and topics you follow'
              : 'Curated stories from your topics and writers'}
          </p>
        </div>
      </header>

      {/* Empty state for Following tab */}
      {tab === 'following' && !hasFollowing && (
        <div className="rounded-2xl border border-dashed border-subtle/70 p-8 text-center">
          <p className="text-sm font-medium text-primary">You're not following anyone yet</p>
          <p className="mt-1 text-xs text-secondary">
            Follow writers and topics to see their stories here
          </p>
        </div>
      )}

      {/* Empty state for Following tab with no posts */}
      {tab === 'following' && hasFollowing && postCards.length === 0 && (
        <div className="rounded-2xl border border-dashed border-subtle/70 p-8 text-center">
          <p className="text-sm font-medium text-primary">No new stories</p>
          <p className="mt-1 text-xs text-secondary">
            Check back later for new content from writers you follow
          </p>
        </div>
      )}

      {/* Post Feed */}
      {postCards.length > 0 && (
        <div className="space-y-4">
          {postCards.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}


