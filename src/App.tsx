import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import HomePage from './pages/HomePage';
import EmployeePage from './pages/EmployeePage';
import Dashboard from './pages/Dashboard';
import SystemSettings from './pages/SystemSettings';
import '@carbon/styles/css/styles.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="main-layout">
        <Menu />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/employees" element={<EmployeePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<SystemSettings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;