import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Shield, AlertTriangle } from 'lucide-react';
import { Button } from '../components/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative mb-8 inline-block">
            <Shield className="w-32 h-32 text-gray-700" />
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <AlertTriangle className="w-16 h-16 text-warning-400" />
            </motion.div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
            <span className="gradient-text">404</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button icon={<Home className="w-4 h-4" />}>
                Go Home
              </Button>
            </Link>
            <Button variant="secondary" onClick={() => window.history.back()} icon={<ArrowLeft className="w-4 h-4" />}>
              Go Back
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <div className="flex items-center justify-center gap-6 text-gray-600 text-sm">
            <Link to="/dashboard" className="hover:text-accent-400 transition-colors">Dashboard</Link>
            <span>|</span>
            <Link to="/prediction" className="hover:text-accent-400 transition-colors">Prediction</Link>
            <span>|</span>
            <Link to="/about" className="hover:text-accent-400 transition-colors">About</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
