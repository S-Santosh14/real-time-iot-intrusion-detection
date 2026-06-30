import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Cpu,
  Network,
  AlertTriangle,
  CheckCircle,
  Shield,
  FileText,
  Send,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../components/Button';
import { predictionService, metricsService } from '../services/api';
import { mockPredictionResult, mockMetrics } from '../services/mockData';
import { getThreatColor, formatPercentage } from '../utils/helpers';

const inputFields = [
  { name: 'flow_duration', label: 'Flow Duration', type: 'number', placeholder: 'e.g., 123456' },
  { name: 'fwd_packets_len_max', label: 'Fwd Packet Max', type: 'number', placeholder: 'e.g., 1500' },
  { name: 'bwd_packets_len_total', label: 'Bwd Packet Total', type: 'number', placeholder: 'e.g., 54321' },
  { name: 'flow_packets_per_sec', label: 'Flow Pkts/s', type: 'number', placeholder: 'e.g., 12.5' },
  { name: 'flow_bytes_per_sec', label: 'Flow Bytes/s', type: 'number', placeholder: 'e.g., 12345' },
  { name: 'fwd_init_win_bytes', label: 'Fwd Init Win', type: 'number', placeholder: 'e.g., 65535' },
  { name: 'bwd_init_win_bytes', label: 'Bwd Init Win', type: 'number', placeholder: 'e.g., 65535' },
  { name: 'fwd_packets_len_total', label: 'Fwd Packet Total', type: 'number', placeholder: 'e.g., 34567' },
  { name: 'fwd_header_len', label: 'Fwd Header Len', type: 'number', placeholder: 'e.g., 52' },
  { name: 'bwd_header_len', label: 'Bwd Header Len', type: 'number', placeholder: 'e.g., 52' },
];

export default function Prediction() {
  const [selectedModel, setSelectedModel] = useState('cnn');
  const [inputMode, setInputMode] = useState('manual');
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setResult(null);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let response;
      if (inputMode === 'csv' && fileInputRef.current?.files[0]) {
        const csvFormData = new FormData();
        csvFormData.append('file', fileInputRef.current.files[0]);
        csvFormData.append('model', selectedModel);
        // response = await predictionService.predictFromCSV(csvFormData);
        await new Promise((r) => setTimeout(r, 1500));
        response = { ...mockPredictionResult, prediction: 'Batch Analysis Complete' };
      } else {
        const payload = { ...formData, model: selectedModel };
        // response = await predictionService.predict(payload);
        await new Promise((r) => setTimeout(r, 1500));
        response = mockPredictionResult;
      }
      setResult(response);
    } catch (err) {
      setError(err.message || 'Prediction failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({});
    setResult(null);
    setError(null);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const threatStyles = result ? getThreatColor(result.threatLevel) : null;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Live <span className="gradient-text">Prediction</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Analyze network traffic in real-time using our trained deep learning models
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Model Selection & Mode Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-lg font-semibold text-white">Configuration</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedModel('cnn')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                        selectedModel === 'cnn'
                          ? 'bg-primary-400/20 border border-primary-400/50 text-primary-400'
                          : 'bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white'
                      }`}
                    >
                      <Cpu className="w-4 h-4" />
                      CNN
                    </button>
                    <button
                      onClick={() => setSelectedModel('rnn')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                        selectedModel === 'rnn'
                          ? 'bg-accent-400/20 border border-accent-400/50 text-accent-400'
                          : 'bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white'
                      }`}
                    >
                      <Network className="w-4 h-4" />
                      RNN
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-1 bg-gray-800/50 rounded-lg w-fit">
                <button
                  onClick={() => setInputMode('manual')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    inputMode === 'manual'
                      ? 'bg-accent-400/20 text-accent-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Manual Input
                </button>
                <button
                  onClick={() => setInputMode('csv')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    inputMode === 'csv'
                      ? 'bg-accent-400/20 text-accent-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Upload CSV
                </button>
              </div>
            </motion.div>

            {/* Input Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {inputMode === 'manual' ? (
                    <motion.div
                      key="manual"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="grid sm:grid-cols-2 gap-4"
                    >
                      {inputFields.map((field) => (
                        <div key={field.name}>
                          <label className="block text-sm text-gray-400 mb-2">{field.label}</label>
                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name] || ''}
                            onChange={handleInputChange}
                            placeholder={field.placeholder}
                            className="w-full px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-accent-400 focus:outline-none focus:ring-1 focus:ring-accent-400/50 transition-all"
                          />
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="csv"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center hover:border-accent-400/50 transition-colors"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="hidden"
                        id="csv-upload"
                      />
                      <label
                        htmlFor="csv-upload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        <div className="w-14 h-14 rounded-xl bg-accent-400/20 flex items-center justify-center">
                          <Upload className="w-6 h-6 text-accent-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            {fileName || 'Click to upload CSV'}
                          </p>
                          <p className="text-gray-500 text-sm">
                            {fileName ? 'File selected' : 'Or drag and drop'}
                          </p>
                        </div>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 mt-8">
                  <Button type="submit" isLoading={isLoading} icon={<Send className="w-4 h-4" />}>
                    Predict
                  </Button>
                  <Button type="button" variant="secondary" onClick={handleReset} disabled={isLoading}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Result Section */}
          <div className="space-y-6">
            {/* Model Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent-400" />
                Model Performance
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Accuracy', value: mockMetrics[selectedModel].accuracy },
                  { label: 'Precision', value: mockMetrics[selectedModel].precision },
                  { label: 'Recall', value: mockMetrics[selectedModel].recall },
                  { label: 'F1 Score', value: mockMetrics[selectedModel].f1Score },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400 text-sm">{metric.label}</span>
                      <span className="text-white font-medium">{formatPercentage(metric.value)}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value * 100}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-accent-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Prediction Result */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-6 border border-danger-400/30"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-danger-400" />
                    <div>
                      <p className="text-white font-medium">Error</p>
                      <p className="text-gray-400 text-sm">{error}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`glass-card p-6 border ${threatStyles?.border}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {result.threatLevel === 'Low' ? (
                      <CheckCircle className="w-6 h-6 text-success-400" />
                    ) : (
                      <Shield className={`w-6 h-6 ${threatStyles?.text}`} />
                    )}
                    <h3 className="text-lg font-semibold text-white">Prediction Result</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm">Classification</p>
                      <p className="text-xl font-bold text-white">{result.prediction}</p>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">Confidence</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.confidence * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-accent-400 rounded-full"
                          />
                        </div>
                        <span className="text-white font-medium">
                          {formatPercentage(result.confidence)}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">Threat Level</p>
                      <div
                        className={`inline-flex items-center gap-2 mt-1 px-3 py-1.5 rounded-lg ${threatStyles?.bg} border ${threatStyles?.border}`}
                      >
                        <AlertTriangle className={`w-4 h-4 ${threatStyles?.text}`} />
                        <span className={`font-medium ${threatStyles?.text}`}>
                          {result.threatLevel}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-gray-400 text-sm">Recommendation</p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {result.recommendation}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-gray-700">
                      <p className="text-gray-500 text-xs">
                        Timestamp: {new Date(result.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
