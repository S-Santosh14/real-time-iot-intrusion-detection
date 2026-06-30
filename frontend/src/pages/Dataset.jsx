import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Database, Activity, Shield, AlertTriangle, Wifi } from 'lucide-react';
import { mockDatasetInfo } from '../services/mockData';
import { formatNumber } from '../utils/helpers';

const COLORS = [
  '#00fff4',
  '#ef4444',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#10b981',
  '#6366f1',
  '#f97316',
];

export default function Dataset() {
  const dataset = mockDatasetInfo;

  const pieData = dataset.attackTypes.map((type) => ({
    name: type.name,
    value: type.count,
  }));

  const barData = dataset.attackTypes.map((type) => ({
    name: type.name.length > 6 ? type.name.slice(0, 6) + '..' : type.name,
    count: type.count,
    percentage: type.percentage,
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
            Dataset <span className="gradient-text">RT-IoT2022</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive real-world IoT network traffic dataset for intrusion detection research
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Total Samples', value: formatNumber(dataset.totalSamples), icon: Database },
            { label: 'Features', value: dataset.features, icon: Activity },
            { label: 'Normal Traffic', value: formatNumber(dataset.normalTraffic), icon: Shield },
            { label: 'Attack Types', value: dataset.attackTypes.length - 1, icon: AlertTriangle },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-5 text-center"
            >
              <stat.icon className="w-8 h-8 text-accent-400 mx-auto mb-3" />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Description Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-success-400/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-success-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Normal Traffic</h3>
                <p className="text-gray-400 text-sm">Legitimate IoT network activity</p>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl font-bold text-success-400">
                {formatNumber(dataset.normalTraffic)}
              </span>
              <span className="text-gray-400 text-sm">
                ({dataset.attackTypes[0].percentage}%)
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              Includes smart home devices, sensors, and normal network communication patterns.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-danger-400/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-danger-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Attack Traffic</h3>
                <p className="text-gray-400 text-sm">Malicious network activity</p>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl font-bold text-danger-400">
                {formatNumber(dataset.attackTraffic)}
              </span>
              <span className="text-gray-400 text-sm">
                ({(100 - dataset.attackTypes[0].percentage).toFixed(1)}%)
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              DDoS, DoS, reconnaissance, brute force, web attacks, malware, and other threats.
            </p>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-accent-400" />
              Traffic Distribution
            </h3>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="transparent"
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {dataset.attackTypes.slice(0, 6).map((type, index) => (
                <div key={type.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-xs text-gray-400">{type.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent-400" />
              Attack Type Distribution
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" stroke="#4b5563" fontSize={12} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#4b5563"
                    fontSize={11}
                    width={60}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: '1px solid rgba(0, 255, 244, 0.2)',
                      borderRadius: '8px',
                    }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar
                    dataKey="count"
                    fill="#00fff4"
                    radius={[0, 4, 4, 0]}
                    opacity={0.8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Attack Types Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-card overflow-hidden"
        >
          <div className="p-6 border-b border-cyber-border">
            <h3 className="text-lg font-semibold text-white">Detailed Attack Statistics</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cyber-darker">
                <tr>
                  <th className="text-left py-3 px-6 text-gray-400 font-medium text-sm">Attack Type</th>
                  <th className="text-right py-3 px-6 text-gray-400 font-medium text-sm">Samples</th>
                  <th className="text-right py-3 px-6 text-gray-400 font-medium text-sm">Percentage</th>
                  <th className="py-3 px-6 text-gray-400 font-medium text-sm w-24">Distribution</th>
                </tr>
              </thead>
              <tbody>
                {dataset.attackTypes.map((type, index) => (
                  <tr key={type.name} className="border-t border-cyber-border hover:bg-white/5">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-sm"
                          style={{ backgroundColor: COLORS[index] }}
                        />
                        <span className="text-white font-medium">{type.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right text-gray-300">
                      {formatNumber(type.count)}
                    </td>
                    <td className="py-4 px-6 text-right text-gray-300">{type.percentage}%</td>
                    <td className="py-4 px-6">
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${type.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: COLORS[index] }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
