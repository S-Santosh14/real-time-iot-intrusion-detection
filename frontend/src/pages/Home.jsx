import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield,
  Activity,
  Zap,
  Brain,
  Network,
  Github,
  ArrowRight,
  Lock,
  Cpu,
} from 'lucide-react';
import { Button } from '../components/Button';

const features = [
  {
    icon: <Activity className="w-6 h-6" />,
    title: 'Real-Time Detection',
    description: 'Continuous monitoring of IoT network traffic for instant threat identification',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'XGBoost Feature Selection',
    description: 'Advanced gradient boosting for optimal feature importance ranking',
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'CNN Model',
    description: 'Convolutional Neural Network for spatial pattern recognition in network data',
  },
  {
    icon: <Network className="w-6 h-6" />,
    title: 'RNN Model',
    description: 'Recurrent Neural Network optimized for sequential traffic analysis',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'RT-IoT2022 Dataset',
    description: 'Trained on real-world IoT attack scenarios with 123,117 samples',
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: '98.5% Accuracy',
    description: 'High precision intrusion detection with minimal false positives',
  },
];

const stats = [
  { value: '123K+', label: 'Network Samples' },
  { value: '20', label: 'Selected Features' },
  { value: '98.5%', label: 'Accuracy Rate' },
  { value: '8+', label: 'Attack Types' },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow" />
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent-400/50 to-transparent"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Cpu className="w-4 h-4 text-accent-400" />
              <span className="text-sm text-gray-300">Final Year Major Project</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-white">Real-Time Intrusion</span>
            <br />
            <span className="gradient-text">Detection in IoT Network</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Leveraging XGBoost-Based Feature Selection and Deep Neural Networks for
            advanced threat detection in IoT infrastructure. Achieving superior accuracy
            with CNN and RNN architectures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/dashboard">
              <Button size="lg" icon={<Activity className="w-5 h-5" />}>
                View Dashboard
              </Button>
            </Link>
            <Link to="/prediction">
              <Button variant="secondary" size="lg" icon={<Zap className="w-5 h-5" />}>
                Live Prediction
              </Button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="lg" icon={<Github className="w-5 h-5" />}>
                GitHub
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative py-12 border-y border-cyber-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Advanced Protection Features
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              State-of-the-art intrusion detection system powered by machine learning
              and deep neural networks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card p-6 group cursor-default"
              >
                <div className="feature-icon mb-4 group-hover:border-accent-400/50 transition-colors">
                  <span className="text-accent-400">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 text-center neon-glow"
          >
            <Shield className="w-16 h-16 text-accent-400 mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Secure Your IoT Network?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Experience real-time threat detection with our advanced AI-powered
              intrusion detection system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/prediction">
                <Button size="lg">
                  Start Live Prediction
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/architecture">
                <Button variant="secondary" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
