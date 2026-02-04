/**
 * Right Sidebar - Medium-style content recommendations
 * ONLY logic additions - NO visual design changes
 */

import { StaffPicks } from '../blocks/StaffPicks'
import { WhoToFollow } from '../blocks/WhoToFollow'
import { RecommendedTopics } from '../blocks/RecommendedTopics'
import { staffPicks } from '../../services/mockPosts'
import { whoToFollow } from '../../services/mockAuthors'
import { recommendedTopics } from '../../services/mockTags'

export function RightSidebar() {
  return (
    <div className="glass-panel h-full space-y-6 p-4 text-sm text-secondary">
      <StaffPicks posts={staffPicks} />

      <div className="border-t border-subtle pt-6">
        <RecommendedTopics topics={recommendedTopics} />
      </div>

      <div className="border-t border-subtle pt-6">
        <WhoToFollow authors={whoToFollow} />
      </div>
    </div>
  )
}


