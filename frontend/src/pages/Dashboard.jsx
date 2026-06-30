import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  Activity,
  Target,
  TrendingUp,
  AlertTriangle,
  BarChart as BarChartIcon,
  PieChartIcon,
  Shield,
  Clock,
} from 'lucide-react';
import { mockMetrics, mockFeatureImportance, mockDatasetInfo } from '../services/mockData';
import { formatPercentage } from '../utils/helpers';

const COLORS = ['#00fff4', '#00a2ff', '#8b5cf6', '#f59e0b', '#ef4444'];

const performanceData = [
  { epoch: 1, trainLoss: 0.85, valLoss: 0.89 },
  { epoch: 2, trainLoss: 0.72, valLoss: 0.78 },
  { epoch: 3, trainLoss: 0.58, valLoss: 0.65 },
  { epoch: 4, trainLoss: 0.45, valLoss: 0.52 },
  { epoch: 5, trainLoss: 0.35, valLoss: 0.42 },
  { epoch: 6, trainLoss: 0.28, valLoss: 0.36 },
  { epoch: 7, trainLoss: 0.22, valLoss: 0.31 },
  { epoch: 8, trainLoss: 0.18, valLoss: 0.27 },
  { epoch: 9, trainLoss: 0.15, valLoss: 0.24 },
  { epoch: 10, trainLoss: 0.12, valLoss: 0.22 },
];

const detectionOverTime = [
  { day: 'Mon', threats: 45, normal: 230 },
  { day: 'Tue', threats: 38, normal: 280 },
  { day: 'Wed', threats: 52, normal: 260 },
  { day: 'Thu', threats: 29, normal: 310 },
  { day: 'Fri', threats: 41, normal: 290 },
  { day: 'Sat', threats: 18, normal: 350 },
  { day: 'Sun', threats: 15, normal: 380 },
];

const attackDistribution = [
  { name: 'DDoS', value: 18542, color: '#ef4444' },
  { name: 'DoS', value: 16432, color: '#f59e0b' },
  { name: 'Reconnaissance', value: 12876, color: '#8b5cf6' },
  { name: 'Brute Force', value: 11234, color: '#ec4899' },
  { name: 'Web', value: 9876, color: '#06b6d4' },
];

export default function Dashboard() {
  const [selectedModel, setSelectedModel] = useState('cnn');
  const [metrics, setMetrics] = useState(mockMetrics.cnn);

  useEffect(() => {
    setMetrics(mockMetrics[selectedModel]);
  }, [selectedModel]);

  const statCards = [
    {
      title: 'Accuracy',
      value: formatPercentage(metrics.accuracy),
      icon: Target,
      color: 'success',
      description: 'Predictions correct',
    },
    {
      title: 'Precision',
      value: formatPercentage(metrics.precision),
      icon: Activity,
      color: 'primary',
      description: 'True positives ratio',
    },
    {
      title: 'Recall',
      value: formatPercentage(metrics.recall),
      icon: TrendingUp,
      color: 'accent',
      description: 'Detection sensitivity',
    },
    {
      title: 'F1 Score',
      value: formatPercentage(metrics.f1Score),
      icon: BarChartIcon,
      color: 'warning',
      description: 'Harmonic mean',
    },
    {
      title: 'ROC-AUC',
      value: formatPercentage(metrics.rocAuc),
      icon: Shield,
      color: 'success',
      description: 'Model discriminability',
    },
    {
      title: 'Detection Rate',
      value: formatPercentage(metrics.detectionRate),
      icon: AlertTriangle,
      color: 'danger',
      description: 'Threats identified',
    },
  ];

  const featureImportanceTop5 = mockFeatureImportance.slice(0, 5);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Analytics <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-gray-400">Real-time intrusion detection performance metrics</p>
          </div>

          <div className="flex items-center gap-3">
            {['cnn', 'rnn'].map((model) => (
              <button
                key={model}
                onClick={() => setSelectedModel(model)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedModel === model
                    ? 'bg-accent-400/20 border border-accent-400/50 text-accent-400'
                    : 'bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white'
                }`}
              >
                {model.toUpperCase()}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-card p-4 group hover:neon-glow transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <stat.icon
                  className={`w-5 h-5 ${
                    stat.color === 'success'
                      ? 'text-success-400'
                      : stat.color === 'danger'
                      ? 'text-danger-400'
                      : stat.color === 'warning'
                      ? 'text-warning-400'
                      : stat.color === 'accent'
                      ? 'text-accent-400'
                      : 'text-primary-400'
                  }`}
                />
                <span className="text-[10px] text-gray-600 uppercase">{stat.description}</span>
              </div>
              <p
                className={`text-xl font-bold ${
                  stat.color === 'success'
                    ? 'text-success-400'
                    : stat.color === 'danger'
                    ? 'text-danger-400'
                    : stat.color === 'warning'
                    ? 'text-warning-400'
                    : stat.color === 'accent'
                    ? 'text-accent-400'
                    : 'text-primary-400'
                }`}
              >
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Training Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent-400" />
              Training Performance
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="trainGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00fff4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00fff4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="valGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00a2ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00a2ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="epoch" stroke="#4b5563" fontSize={12} />
                  <YAxis stroke="#4b5563" fontSize={12} tickFormatter={(v) => v.toFixed(1)} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="trainLoss"
                    stroke="#00fff4"
                    fill="url(#trainGradient)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="valLoss"
                    stroke="#00a2ff"
                    fill="url(#valGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-accent-400" />
                <span className="text-xs text-gray-400">Training Loss</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-primary-400" />
                <span className="text-xs text-gray-400">Validation Loss</span>
              </div>
            </div>
          </motion.div>

          {/* Attack Distribution Pie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-accent-400" />
              Attack Distribution
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attackDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {attackDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => value.toLocaleString()}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {attackDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-400">{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Detection Over Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent-400" />
              Weekly Detection Summary
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={detectionOverTime}>
                  <XAxis dataKey="day" stroke="#4b5563" fontSize={12} />
                  <YAxis stroke="#4b5563" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar dataKey="threats" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.8} />
                  <Bar dataKey="normal" fill="#10b981" radius={[4, 4, 0, 0]} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-danger-400" />
                <span className="text-xs text-gray-400">Threats Detected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-success-400" />
                <span className="text-xs text-gray-400">Normal Traffic</span>
              </div>
            </div>
          </motion.div>

          {/* Feature Importance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BarChartIcon className="w-5 h-5 text-accent-400" />
              Top 5 Features
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportanceTop5} layout="vertical" margin={{ left: 30 }}>
                  <XAxis
                    type="number"
                    stroke="#4b5563"
                    fontSize={12}
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                  />
                  <YAxis type="category" dataKey="feature" stroke="#4b5563" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${(value * 100).toFixed(2)}%`, 'Importance']}
                  />
                  <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                    {featureImportanceTop5.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} opacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Confusion Matrix & ROC Placeholder */}
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Confusion Matrix</h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div />
              <div className="text-xs text-gray-400">Predicted Normal</div>
              <div className="text-xs text-gray-400">Predicted Attack</div>

              <div className="text-xs text-gray-400 py-4">Actual Normal</div>
              <div className="bg-success-400/20 border border-success-400/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-success-400">35,892</p>
                <p className="text-xs text-gray-400">True Negative</p>
              </div>
              <div className="bg-warning-400/20 border border-warning-400/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-warning-400">1,567</p>
                <p className="text-xs text-gray-400">False Positive</p>
              </div>

              <div className="text-xs text-gray-400 py-4">Actual Attack</div>
              <div className="bg-danger-400/20 border border-danger-400/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-danger-400">1,823</p>
                <p className="text-xs text-gray-400">False Negative</p>
              </div>
              <div className="bg-accent-400/20 border border-accent-400/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-accent-400">83,835</p>
                <p className="text-xs text-gray-400">True Positive</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">ROC Curve</h3>
            <div className="h-56 relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[
                    { fpr: 0, tpr: 0 },
                    { fpr: 0.05, tpr: 0.85 },
                    { fpr: 0.1, tpr: 0.94 },
                    { fpr: 0.15, tpr: 0.97 },
                    { fpr: 0.2, tpr: 0.985 },
                    { fpr: 0.5, tpr: 0.995 },
                    { fpr: 1, tpr: 1 },
                  ]}
                  margin={{ top: 10, right: 30, bottom: 20, left: 30 }}
                >
                  <XAxis
                    dataKey="fpr"
                    stroke="#4b5563"
                    fontSize={10}
                    tickFormatter={(v) => v.toFixed(1)}
                  />
                  <YAxis stroke="#4b5563" fontSize={10} tickFormatter={(v) => v.toFixed(1)} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="tpr"
                    stroke="#00fff4"
                    fill="#00fff4"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="absolute top-2 right-2 text-xs text-gray-400">
                AUC = {formatPercentage(metrics.rocAuc)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
