import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import ActivityDetailsPage from './pages/ActivityDetailsPage/ActivityDetailsPage';
import AddSignalPage from './pages/AddSignalPage/AddSignalPage';
import EditSignalPage from './pages/EditSignalPage/EditSignalPage';
import SignalsPage from './pages/SignalsPage/SignalsPage';
import MyHistoryPage from './pages/MyHistoryPage/MyHistoryPage';

function App() {

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/activities/:id" element={<ActivityDetailsPage />} />
      <Route path="/add-signal" element={<AddSignalPage />} />
      <Route path="/signals/:id/edit" element={<EditSignalPage />} />
      <Route path="/signals" element={<SignalsPage />} />
      <Route path="/my-history" element={<MyHistoryPage />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

export default App
