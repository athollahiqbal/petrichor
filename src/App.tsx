import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SessionDetailPage from './pages/SessionDetailPage';
import UploadFlowPage from './pages/UploadFlowPage';
import ReviewFlowPage from './pages/ReviewFlowPage';
import { SessionProvider } from './context/SessionContext';

function App() {
  return (
    <SessionProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Navigate to="/session/session-1" replace />} />
            <Route path="/session/:sessionId" element={<SessionDetailPage />} />
            <Route path="/session/:sessionId/upload/:studentId" element={<UploadFlowPage />} />
            <Route path="/session/:sessionId/review" element={<ReviewFlowPage />} />
          </Routes>
        </div>
      </Router>
    </SessionProvider>
  );
}

export default App;
