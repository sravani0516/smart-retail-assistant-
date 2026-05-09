import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import Forecast from './pages/Forecast';
import Anomalies from './pages/Anomalies';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="assistant" element={<AIAssistant />} />
            <Route path="forecast" element={<Forecast />} />
            <Route path="anomalies" element={<Anomalies />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
