import { motion } from 'framer-motion';
import {
  Target,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Rocket,
  Settings,
  Globe,
  TrendingUp,
} from 'lucide-react';

const sections = [
  {
    icon: <AlertTriangle className="w-6 h-6" />,
    title: 'Problem Statement',
    description:
      'IoT networks are increasingly vulnerable to sophisticated cyber attacks. Traditional intrusion detection systems struggle with the high dimensionality and evolving nature of IoT traffic patterns, leading to high false positive rates and missed detections.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Objectives',
    description:
      'To develop a real-time intrusion detection system for IoT networks using XGBoost-based feature selection and deep neural networks, achieving high accuracy with minimal false positives.',
    bullets: [
      'Reduce feature dimensionality using XGBoost importance ranking',
      'Compare CNN and RNN architectures for threat detection',
      'Achieve real-time detection performance',
      'Minimize false positive rates',
    ],
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: 'Existing System',
    description:
      'Current systems rely on rule-based detection or traditional ML algorithms. They suffer from high computational overhead, inability to detect novel attacks, and poor performance with imbalanced datasets.',
    issues: [
      'High false positive rates (15-25%)',
      'Limited detection of zero-day attacks',
      'Scalability issues with large networks',
      'Manual rule update requirements',
    ],
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Proposed System',
    description:
      'A hybrid approach combining XGBoost feature selection with CNN and RNN deep learning models. The system automatically identifies the most relevant features and learns complex traffic patterns.',
    features: [
      'XGBoost for optimal feature selection (83 to 20 features)',
      'CNN for spatial pattern recognition',
      'RNN for temporal sequence analysis',
      'Real-time processing pipeline',
    ],
  },
];

const advantages = [
  { icon: <TrendingUp className="w-5 h-5" />, title: '98.5% Detection Accuracy' },
  { icon: <CheckCircle className="w-5 h-5" />, title: '75% Feature Reduction' },
  { icon: <Rocket className="w-5 h-5" />, title: 'Real-Time Processing' },
  { icon: <Globe className="w-5 h-5" />, title: 'Multi-Attack Detection' },
];

const applications = [
  'Smart Home Security',
  'Industrial IoT Protection',
  'Healthcare Device Monitoring',
  'Smart City Infrastructure',
  'Automotive Networks',
  'Agricultural IoT Systems',
];

const futureScope = [
  'Extension to federated learning for distributed IoT networks',
  'Integration with edge computing for faster response',
  'Support for 5G network traffic analysis',
  'Automated threat response mechanisms',
  'Cross-platform deployment capabilities',
];

export default function About() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About the <span className="gradient-text">Project</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive approach to IoT network security using advanced machine learning
            and deep learning techniques.
          </p>
        </motion.div>

        {/* Main Sections */}
        <div className="grid gap-8 mb-16">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8"
            >
              <div className="flex items-start gap-4">
                <div className="feature-icon shrink-0">{section.icon}</div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-3">{section.title}</h2>
                  <p className="text-gray-400 leading-relaxed mb-4">{section.description}</p>

                  {section.bullets && (
                    <ul className="space-y-2">
                      {section.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.features && (
                    <ul className="space-y-2">
                      {section.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                          <CheckCircle className="w-4 h-4 text-success-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.issues && (
                    <ul className="space-y-2">
                      {section.issues.map((issue, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                          <AlertTriangle className="w-4 h-4 text-warning-400" />
                          {issue}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Advantages */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Key <span className="gradient-text">Advantages</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {advantages.map((adv, index) => (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-4 text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-success-400/10 flex items-center justify-center group-hover:bg-success-400/20 transition-colors">
                  <span className="text-success-400">{adv.icon}</span>
                </div>
                <p className="text-sm text-gray-300 font-medium">{adv.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Applications & Future Scope */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-accent-400" />
              Applications
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {applications.map((app) => (
                <div
                  key={app}
                  className="px-3 py-2 rounded-lg bg-primary-400/10 border border-primary-400/20 text-sm text-gray-300 hover:border-accent-400/40 transition-colors"
                >
                  {app}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-accent-400" />
              Future Scope
            </h2>
            <ul className="space-y-3">
              {futureScope.map((scope, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-accent-400 mt-1">→</span>
                  {scope}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
