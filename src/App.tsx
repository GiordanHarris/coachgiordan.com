import { Navigate, Route, Routes } from 'react-router-dom'
import { CoachingPage } from './pages/CoachingPage'
import { HubPage } from './pages/HubPage'
import { RecruitReadyPage } from './pages/RecruitReadyPage'
import { VideoAnalysisPage } from './pages/VideoAnalysisPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HubPage />} />
      <Route path="/recruit-ready" element={<RecruitReadyPage />} />
      <Route path="/coaching" element={<CoachingPage />} />
      <Route path="/video-analysis" element={<VideoAnalysisPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
