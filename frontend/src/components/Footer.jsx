import { Link } from 'react-router-dom';
import { Shield, Github, Mail, FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-cyber-darker border-t border-cyber-border">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-accent-400" />
              <span className="font-bold text-xl text-white">
                IoT<span className="text-accent-400">Sentinel</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Real-Time Intrusion Detection in IoT Network Using XGBoost-Based Feature Selection
              and Deep Neural Networks. A comprehensive cybersecurity solution for modern IoT
              infrastructure.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/prediction', label: 'Live Prediction' },
                { to: '/models', label: 'Models' },
                { to: '/dataset', label: 'Dataset' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-accent-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@example.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Support
                </a>
              </li>
              <li>
                <Link
                  to="/about"
                  className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Documentation
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}