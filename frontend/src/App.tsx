import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import MainLayout from './layouts/MainLayout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Architecture = lazy(() => import('./pages/Architecture'));
const Dataset = lazy(() => import('./pages/Dataset'));
const Features = lazy(() => import('./pages/Features'));
const Models = lazy(() => import('./pages/Models'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Prediction = lazy(() => import('./pages/Prediction'));
const Team = lazy(() => import('./pages/Team'));
const NotFound = lazy(() => import('./pages/NotFound'));

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-dark">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-accent-400/20" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-400 animate-spin" />
        </div>
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="architecture" element={<Architecture />} />
            <Route path="dataset" element={<Dataset />} />
            <Route path="features" element={<Features />} />
            <Route path="models" element={<Models />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="prediction" element={<Prediction />} />
            <Route path="team" element={<Team />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
