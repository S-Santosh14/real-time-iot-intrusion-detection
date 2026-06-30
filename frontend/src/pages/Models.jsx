import { motion } from 'framer-motion';
import { Brain, Network, Activity, Target, Cpu, Layers, Zap, CheckCircle } from 'lucide-react';
import { mockModelComparison } from '../services/mockData';

const cnnDetails = {
  description:
    'Convolutional Neural Networks excel at extracting spatial patterns from network traffic data. By applying convolutional filters, the model learns hierarchical representations of packet sequences.',
  advantages: [
    'Excellent at detecting spatial patterns in network packets',
    'Robust to minor variations in attack patterns',
    'Efficient feature extraction through convolution',
    'Lower computational overhead compared to RNNs',
  ],
  useCase:
    'Ideal for packet-level intrusion detection where the spatial arrangement of features within network flows indicates attack behavior.',
  layers: ['Conv1D Layer (64 filters)', 'MaxPooling1D', 'Conv1D Layer (128 filters)', 'GlobalMaxPooling', 'Dense (128 units)', 'Dropout (0.5)', 'Output Layer (softmax)'],
};

const rnnDetails = {
  description:
    'Recurrent Neural Networks are designed for sequential data analysis. The LSTM and GRU units capture temporal dependencies in network traffic over time.',
  advantages: [
    'Superior for time-series pattern recognition',
    'Memory of past states improves detection',
    'Effective for detecting gradual attacks',
    'Better handling of variable-length sequences',
  ],
  useCase:
    'Best suited for flow-level anomaly detection where the temporal evolution of network behavior indicates potential threats.',
  layers: ['LSTM Layer (128 units)', 'Dropout (0.3)', 'LSTM Layer (64 units)', 'Dropout (0.3)', 'Dense (64 units)', 'Dropout (0.5)', 'Output Layer (softmax)'],
};

export default function Models() {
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
            Deep Learning <span className="gradient-text">Models</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comparing CNN and RNN architectures for IoT intrusion detection
          </p>
        </motion.div>

        {/* Model Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* CNN Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden"
          >
            <div className="p-6 border-b border-cyber-border bg-gradient-to-r from-primary-500/10 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary-400/20 flex items-center justify-center">
                  <Layers className="w-7 h-7 text-primary-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">CNN</h2>
                  <p className="text-gray-400 text-sm">Convolutional Neural Network</p>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-gray-400 text-sm leading-relaxed">{cnnDetails.description}</p>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-400" />
                  Key Advantages
                </h4>
                <ul className="space-y-2">
                  {cnnDetails.advantages.map((adv, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="w-1 h-1 rounded-full bg-primary-400 mt-2 shrink-0" />
                      {adv}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent-400" />
                  Use Case
                </h4>
                <p className="text-gray-400 text-sm">{cnnDetails.useCase}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-warning-400" />
                  Architecture
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cnnDetails.layers.map((layer, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded bg-primary-400/10 border border-primary-400/20 text-xs text-gray-300"
                    >
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RNN Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden"
          >
            <div className="p-6 border-b border-cyber-border bg-gradient-to-r from-accent-500/10 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-accent-400/20 flex items-center justify-center">
                  <Network className="w-7 h-7 text-accent-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">RNN</h2>
                  <p className="text-gray-400 text-sm">Recurrent Neural Network</p>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-gray-400 text-sm leading-relaxed">{rnnDetails.description}</p>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-400" />
                  Key Advantages
                </h4>
                <ul className="space-y-2">
                  {rnnDetails.advantages.map((adv, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="w-1 h-1 rounded-full bg-accent-400 mt-2 shrink-0" />
                      {adv}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent-400" />
                  Use Case
                </h4>
                <p className="text-gray-400 text-sm">{rnnDetails.useCase}</p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-warning-400" />
                  Architecture
                </h4>
                <div className="flex flex-wrap gap-2">
                  {rnnDetails.layers.map((layer, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded bg-accent-400/10 border border-accent-400/20 text-xs text-gray-300"
                    >
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card overflow-hidden"
        >
          <div className="p-6 border-b border-cyber-border">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent-400" />
              Performance Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cyber-darker">
                <tr>
                  <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Metric</th>
                  {mockModelComparison.map((model) => (
                    <th key={model.model} className="py-4 px-6 text-center font-medium">
                      <span className={model.model === 'CNN' ? 'text-primary-400' : 'text-accent-400'}>
                        {model.model}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-cyber-border hover:bg-white/5">
                  <td className="py-4 px-6 text-gray-300">Architecture</td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6 text-center text-gray-400 text-sm">
                      {model.architecture}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border hover:bg-white/5">
                  <td className="py-4 px-6 text-gray-300">Strengths</td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6 text-center text-gray-400 text-sm">
                      {model.strengths}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border hover:bg-white/5">
                  <td className="py-4 px-6 text-gray-300">Applications</td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6 text-center text-gray-400 text-sm">
                      {model.applications}
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border bg-success-400/5">
                  <td className="py-4 px-6">
                    <span className="text-white font-medium">Accuracy</span>
                  </td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6">
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-success-400">{model.accuracy}%</span>
                        <div className="w-20 h-1.5 bg-gray-800 rounded-full mt-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${model.accuracy}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-success-400 rounded-full"
                          />
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border bg-primary-400/5">
                  <td className="py-4 px-6">
                    <span className="text-white font-medium">Precision</span>
                  </td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6">
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-primary-400">{model.precision}%</span>
                        <div className="w-20 h-1.5 bg-gray-800 rounded-full mt-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${model.precision}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="h-full bg-primary-400 rounded-full"
                          />
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border bg-accent-400/5">
                  <td className="py-4 px-6">
                    <span className="text-white font-medium">Recall</span>
                  </td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6">
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-accent-400">{model.recall}%</span>
                        <div className="w-20 h-1.5 bg-gray-800 rounded-full mt-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${model.recall}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full bg-accent-400 rounded-full"
                          />
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-cyber-border bg-warning-400/5">
                  <td className="py-4 px-6">
                    <span className="text-white font-medium">F1 Score</span>
                  </td>
                  {mockModelComparison.map((model) => (
                    <td key={model.model} className="py-4 px-6">
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-warning-400">{model.f1Score}%</span>
                        <div className="w-20 h-1.5 bg-gray-800 rounded-full mt-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${model.f1Score}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="h-full bg-warning-400 rounded-full"
                          />
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid md:grid-cols-2 gap-6"
        >
          <div className="glass-card p-6 flex items-start gap-4">
            <Zap className="w-6 h-6 text-primary-400 shrink-0" />
            <div>
              <h3 className="text-white font-semibold mb-2">CNN Recommendation</h3>
              <p className="text-gray-400 text-sm">
                Choose CNN when detection speed is critical and attack patterns have strong
                spatial characteristics in network packets.
              </p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-start gap-4">
            <Brain className="w-6 h-6 text-accent-400 shrink-0" />
            <div>
              <h3 className="text-white font-semibold mb-2">RNN Recommendation</h3>
              <p className="text-gray-400 text-sm">
                Choose RNN for detecting slow, evolving attacks where temporal patterns
                and sequence analysis are more important.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
