import { MotionConfig } from 'framer-motion'
import { ReviewQueueProvider } from './context/ReviewQueueContext'
import { DashboardPage } from './pages/DashboardPage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReviewQueueProvider>
        <DashboardPage />
      </ReviewQueueProvider>
    </MotionConfig>
  )
}

export default App
