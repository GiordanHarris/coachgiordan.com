import { Route, Routes } from 'react-router-dom'
import { ApplyPage } from './pages/ApplyPage'
import { CoachingPage } from './pages/CoachingPage'
import { HubPage } from './pages/HubPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { CollegePrepPage } from './pages/CollegePrepPage'
import { RecruitReadyRedirect } from './pages/RecruitReadyRedirect'
import { VideoAnalysisPage } from './pages/VideoAnalysisPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HubPage />} />
      <Route path="/college-prep" element={<CollegePrepPage />} />
      <Route path="/college-prep/" element={<CollegePrepPage />} />
      <Route path="/recruit-ready" element={<RecruitReadyRedirect />} />
      <Route path="/recruit-ready/" element={<RecruitReadyRedirect />} />
      <Route path="/coaching" element={<CoachingPage />} />
      <Route path="/coaching/" element={<CoachingPage />} />
      <Route path="/video-analysis" element={<VideoAnalysisPage />} />
      <Route path="/video-analysis/" element={<VideoAnalysisPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/privacy/" element={<PrivacyPage />} />
      <Route path="/apply" element={<ApplyPage />} />
      <Route path="/apply/" element={<ApplyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
