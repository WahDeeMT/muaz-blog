import { Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { LandingPage } from './pages/Landing/LandingPage'
import { FeedPage } from './pages/Feed/FeedPage'
import { PostPage } from './pages/Post/PostPage'
import { EditorPage } from './pages/Editor/EditorPage'
import { DashboardPage } from './pages/Dashboard/DashboardPage'
import { ProfilePage } from './pages/Profile/ProfilePage'

function App() {
  return (
    <AppShell showRightSidebar>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/post/:slug" element={<PostPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

export default App
