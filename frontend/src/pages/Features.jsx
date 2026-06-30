import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TrendingUp, Info, Star, Sparkles } from 'lucide-react';
import { mockTopFeatures, mockFeatureImportance } from '../services/mockData';

export default function Features() {
  const chartData = mockFeatureImportance.map((f) => ({
    name: f.feature.length > 18 ? f.feature.slice(0, 18) + '..' : f.feature,
    importance: f.importance,
    fullName: f.feature,
  }));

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
            Feature <span className="gradient-text">Selection</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            XGBoost-based feature importance ranking to identify the most critical network traffic attributes
          </p>
        </motion.div>

        {/* Why XGBoost Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-12"
        >
          <div className="flex items-start gap-4">
            <div className="feature-icon shrink-0">
              <Sparkles className="w-6 h-6 text-accent-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-3">
                Why XGBoost for Feature Selection?
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                XGBoost (eXtreme Gradient Boosting) provides built-in feature importance scores
                based on how frequently each feature is used in decision splits across all trees.
                This approach naturally identifies the most predictive features for intrusion detection.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  'Automatic feature ranking',
                  'Handles non-linear relationships',
                  'Works with missing values',
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-warning-400" />
                    <span className="text-sm text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Importance Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 mb-12"
        >
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent-400" />
            Feature Importance Scores
          </h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
                <XAxis type="number" stroke="#4b5563" fontSize={12} tickFormatter={(v) => `${(v * 100).toFixed(1)}%`} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#4b5563"
                  fontSize={10}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(0, 255, 244, 0.2)',
                    borderRadius: '8px',
                  }}
                  itemStyle={{ color: '#e2e8f0' }}
                  formatter={(value) => [`${(value * 100).toFixed(2)}%`, 'Importance']}
                  labelFormatter={(label, payload) => payload[0]?.payload?.fullName || label}
                />
                <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                  {chartData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index < 5 ? '#00fff4' : index < 10 ? '#00a2ff' : '#6366f1'}
                      opacity={0.8}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-accent-400" />
              <span className="text-xs text-gray-400">Top 5</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-primary-400" />
              <span className="text-xs text-gray-400">Rank 6-10</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-indigo-500" />
              <span className="text-xs text-gray-400">Rank 11-20</span>
            </div>
          </div>
        </motion.div>

        {/* Top 20 Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-warning-400" />
            Top 20 Selected Features
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockTopFeatures.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ y: -3 }}
                className="glass-card p-4 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-gray-500">#{feature.rank}</span>
                  <span className="text-xs text-accent-400">
                    {(feature.xgboostScore * 100).toFixed(1)}%
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1 font-mono truncate group-hover:text-accent-400 transition-colors">
                  {feature.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card p-6 flex items-start gap-4"
        >
          <Info className="w-6 h-6 text-primary-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-white font-semibold mb-2">Feature Selection Benefits</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              By reducing the original 83 features to the top 20 most significant ones,
              the system achieves faster inference times while maintaining high detection accuracy.
              This reduction also helps prevent overfitting and improves model interpretability.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
