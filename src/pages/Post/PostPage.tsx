/**
 * Post Page - Medium-style single post view
 * ONLY logic additions - NO visual design changes
 */

import { useParams, Link } from 'react-router-dom'
import { PostHeader } from '../../components/blocks/PostHeader'
import { PostActions } from '../../components/blocks/PostActions'
import { usePostStore } from '../../store/usePostStore'
import { useUserStore } from '../../store/useUserStore'
import { formatNumber } from '../../utils/formatNumber'

export function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { getPostBySlug } = usePostStore()
  const { toggleFollowAuthor, isFollowingAuthor } = useUserStore()

  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-dashed border-subtle/70 p-8 text-center">
          <p className="text-sm font-medium text-primary">Post not found</p>
          <p className="mt-1 text-xs text-secondary">
            The story you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/feed"
            className="mt-4 inline-block rounded-full bg-accent-yellow px-4 py-2 text-xs font-semibold text-black transition hover:brightness-105"
          >
            Back to feed
          </Link>
        </div>
      </div>
    )
  }

  const following = isFollowingAuthor(post.author.id)

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Post Header */}
      <PostHeader
        title={post.title}
        subtitle={post.subtitle}
        author={post.author}
        publishDate={post.publishDate}
        readingTime={post.readingTime}
        coverImage={post.coverImage}
      />

      {/* Post Actions */}
      <PostActions postId={post.id} comments={post.comments} />

      {/* Content Placeholder */}
      <div className="prose prose-invert max-w-none space-y-4">
        <div className="rounded-2xl border border-dashed border-subtle/70 p-8 text-center text-xs text-secondary">
          <p className="font-medium text-primary">Content Renderer</p>
          <p className="mt-2">
            The Tiptap-based content renderer will be integrated in a later phase. This area will display the
            post's content blocks (paragraphs, headings, images, code, etc.)
          </p>
        </div>
      </div>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/feed?tag=${tag.slug}`}
                className="rounded-full bg-background-primary px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:bg-accent-yellow/10 hover:text-accent-yellow"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Author Bio */}
      <div className="glass-panel rounded-2xl border border-subtle p-6">
        <div className="flex items-start gap-4">
          <Link to={`/profile/${post.author.username}`}>
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-16 w-16 rounded-full border border-subtle transition-opacity hover:opacity-80"
            />
          </Link>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <Link
                to={`/profile/${post.author.username}`}
                className="text-lg font-semibold text-primary transition-colors hover:text-accent-yellow"
              >
                {post.author.name}
              </Link>
              <button
                onClick={() => toggleFollowAuthor(post.author.id)}
                className={[
                  'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors',
                  following
                    ? 'border border-subtle bg-background-primary text-secondary hover:border-accent-yellow/70 hover:text-primary'
                    : 'bg-accent-yellow text-black hover:brightness-105',
                ].join(' ')}
              >
                {following ? 'Following' : 'Follow'}
              </button>
            </div>
            {post.author.bio && (
              <p className="text-sm leading-relaxed text-secondary">{post.author.bio}</p>
            )}
            {post.author.followersCount && (
              <p className="text-xs text-secondary">
                {formatNumber(post.author.followersCount)} followers
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Comments Placeholder */}
      <div id="comments" className="space-y-4">
        <h2 className="text-lg font-semibold text-primary">
          Responses ({post.comments})
        </h2>
        <div className="rounded-2xl border border-dashed border-subtle/70 p-8 text-center text-xs text-secondary">
          <p className="font-medium text-primary">Comments System</p>
          <p className="mt-2">
            The comment system will be integrated in a later phase. This area will display reader responses and
            allow users to add their own comments.
          </p>
        </div>
      </div>
    </div>
  )
}


