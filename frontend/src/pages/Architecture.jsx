import { motion } from 'framer-motion';
import { ArrowDown, Database, Cpu, Filter, Layers, Brain, Shield, Target, Sparkles, TrendingUp } from 'lucide-react';
import { architectureSteps } from '../services/mockData';

const icons = [
  Database,
  Filter,
  Layers,
  TrendingUp,
  Sparkles,
  Cpu,
  Brain,
  Shield,
  Target,
  Brain,
];

export default function Architecture() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            System <span className="gradient-text">Architecture</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive pipeline from raw IoT network data to real-time intrusion detection
          </p>
        </motion.div>

        {/* Flow Diagram */}
        <div className="relative">
          {architectureSteps.map((step, index) => {
            const Icon = icons[index];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                while={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center justify-center mb-4 last:mb-0"
              >
                {/* Connecting Line */}
                {index < architectureSteps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: '60px' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full z-0"
                  >
                    <div className="w-px h-full bg-gradient-to-b from-accent-400/50 to-primary-400/50" />
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-1">
                      <ArrowDown className="w-4 h-4 text-accent-400 animate-bounce" />
                    </div>
                  </motion.div>
                )}

                {/* Step Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className={`relative z-10 w-full max-w-xl glass-card p-6 ${
                    isEven ? 'md:ml-auto md:mr-8' : 'md:mr-auto md:ml-8'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        index === 7 || index === 8
                          ? 'bg-success-400/20 border border-success-400/30'
                          : 'bg-accent-400/20 border border-accent-400/30'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          index === 7 || index === 8 ? 'text-success-400' : 'text-accent-400'
                        }`}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-mono">STEP {step.id}</span>
                        <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      </div>
                      <p className="text-gray-400 text-sm mt-1">{step.description}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Timeline Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                  className={`absolute hidden md:block ${
                    isEven ? 'left-1/2' : 'left-1/2'
                  } top-1/2 -translate-y-1/2`}
                >
                  <div className="w-4 h-4 rounded-full bg-accent-400 border-4 border-accent-400/30" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Architecture Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="glass-card p-6 text-center">
            <Database className="w-10 h-10 text-primary-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Data Layer</h3>
            <p className="text-gray-400 text-sm">RT-IoT2022 dataset with preprocessing pipeline</p>
          </div>
          <div className="glass-card p-6 text-center">
            <Brain className="w-10 h-10 text-accent-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Model Layer</h3>
            <p className="text-gray-400 text-sm">CNN and RNN deep learning architectures</p>
          </div>
          <div className="glass-card p-6 text-center">
            <Shield className="w-10 h-10 text-success-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Detection Layer</h3>
            <p className="text-gray-400 text-sm">Real-time threat classification</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
