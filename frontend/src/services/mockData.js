export const mockMetrics = {
  cnn: {
    accuracy: 0.9856,
    precision: 0.9823,
    recall: 0.9878,
    f1Score: 0.9850,
    rocAuc: 0.9912,
    detectionRate: 0.9789,
  },
  rnn: {
    accuracy: 0.9789,
    precision: 0.9756,
    recall: 0.9812,
    f1Score: 0.9784,
    rocAuc: 0.9867,
    detectionRate: 0.9712,
  },
};

export const mockModelComparison = [
  {
    model: 'CNN',
    architecture: 'Convolutional Neural Network',
    strengths: 'Excellent at detecting spatial patterns in network traffic',
    applications: 'Packet-level intrusion detection',
    accuracy: 98.56,
    precision: 98.23,
    recall: 98.78,
    f1Score: 98.50,
  },
  {
    model: 'RNN',
    architecture: 'Recurrent Neural Network',
    strengths: 'Superior for sequential and time-series data analysis',
    applications: 'Flow-level anomaly detection',
    accuracy: 97.89,
    precision: 97.56,
    recall: 98.12,
    f1Score: 97.84,
  },
];

export const mockFeatureImportance = [
  { feature: 'flow_duration', importance: 0.1456 },
  { feature: 'fwd_packets_len_max', importance: 0.1234 },
  { feature: 'bwd_packets_len_total', importance: 0.1123 },
  { feature: 'flow_packets_per_sec', importance: 0.1089 },
  { feature: 'flow_bytes_per_sec', importance: 0.0987 },
  { feature: 'fwd_init_win_bytes', importance: 0.0934 },
  { feature: 'bwd_init_win_bytes', importance: 0.0876 },
  { feature: 'fwd_packets_len_total', importance: 0.0823 },
  { feature: 'fwd_header_len', importance: 0.0765 },
  { feature: 'bwd_header_len', importance: 0.0712 },
  { feature: 'fwd_packets_len_min', importance: 0.0654 },
  { feature: 'bwd_packets_len_max', importance: 0.0601 },
  { feature: 'fwd_iat_max', importance: 0.0556 },
  { feature: 'bwd_iat_max', importance: 0.0503 },
  { feature: 'active_max', importance: 0.0456 },
  { feature: 'idle_max', importance: 0.0402 },
  { feature: 'fwd_packets_len_mean', importance: 0.0356 },
  { feature: 'bwd_packets_len_mean', importance: 0.0312 },
  { feature: 'protocol', importance: 0.0267 },
  { feature: 'dscp', importance: 0.0223 },
];

export const mockDatasetInfo = {
  name: 'RT-IoT2022',
  totalSamples: 123117,
  normalTraffic: 37459,
  attackTraffic: 85658,
  features: 83,
  attackTypes: [
    { name: 'Benign', count: 37459, percentage: 30.4 },
    { name: 'DDoS', count: 18542, percentage: 15.1 },
    { name: 'DoS', count: 16432, percentage: 13.3 },
    { name: 'Reconnaissance', count: 12876, percentage: 10.5 },
    { name: 'Brute Force', count: 11234, percentage: 9.1 },
    { name: 'Web-based', count: 9876, percentage: 8.0 },
    { name: 'Malware', count: 8234, percentage: 6.7 },
    { name: 'Infiltration', count: 5567, percentage: 4.5 },
    { name: 'Botnet', count: 2998, percentage: 2.4 },
  ],
};

export const mockTopFeatures = [
  { rank: 1, name: 'flow_duration', description: 'Total duration of the network flow', xgboostScore: 0.1456 },
  { rank: 2, name: 'fwd_packets_len_max', description: 'Maximum packet length in forward direction', xgboostScore: 0.1234 },
  { rank: 3, name: 'bwd_packets_len_total', description: 'Total bytes in backward direction', xgboostScore: 0.1123 },
  { rank: 4, name: 'flow_packets_per_sec', description: 'Packets transmitted per second', xgboostScore: 0.1089 },
  { rank: 5, name: 'flow_bytes_per_sec', description: 'Bytes transmitted per second', xgboostScore: 0.0987 },
  { rank: 6, name: 'fwd_init_win_bytes', description: 'Initial TCP window size forward', xgboostScore: 0.0934 },
  { rank: 7, name: 'bwd_init_win_bytes', description: 'Initial TCP window size backward', xgboostScore: 0.0876 },
  { rank: 8, name: 'fwd_packets_len_total', description: 'Total bytes in forward direction', xgboostScore: 0.0823 },
  { rank: 9, name: 'fwd_header_len', description: 'Forward header length in bytes', xgboostScore: 0.0765 },
  { rank: 10, name: 'bwd_header_len', description: 'Backward header length in bytes', xgboostScore: 0.0712 },
  { rank: 11, name: 'fwd_packets_len_min', description: 'Minimum packet length forward', xgboostScore: 0.0654 },
  { rank: 12, name: 'bwd_packets_len_max', description: 'Maximum packet length backward', xgboostScore: 0.0601 },
  { rank: 13, name: 'fwd_iat_max', description: 'Max inter-arrival time forward', xgboostScore: 0.0556 },
  { rank: 14, name: 'bwd_iat_max', description: 'Max inter-arrival time backward', xgboostScore: 0.0503 },
  { rank: 15, name: 'active_max', description: 'Maximum active connection time', xgboostScore: 0.0456 },
  { rank: 16, name: 'idle_max', description: 'Maximum idle time', xgboostScore: 0.0402 },
  { rank: 17, name: 'fwd_packets_len_mean', description: 'Mean packet length forward', xgboostScore: 0.0356 },
  { rank: 18, name: 'bwd_packets_len_mean', description: 'Mean packet length backward', xgboostScore: 0.0312 },
  { rank: 19, name: 'protocol', description: 'Network protocol type', xgboostScore: 0.0267 },
  { rank: 20, name: 'dscp', description: 'Differentiated Services Code Point', xgboostScore: 0.0223 },
];

export const mockPredictionResult = {
  prediction: 'DDoS Attack',
  confidence: 0.9456,
  threatLevel: 'High',
  recommendation: 'Immediate network isolation recommended. Block source IP and investigate network perimeter.',
  timestamp: new Date().toISOString(),
};

export const architectureSteps = [
  {
    id: 1,
    title: 'RT-IoT2022 Dataset',
    description: 'Real-world IoT network traffic dataset with 123,117 samples and 83 features',
  },
  {
    id: 2,
    title: 'Preprocessing',
    description: 'Data cleaning, handling missing values, and removing duplicates',
  },
  {
    id: 3,
    title: 'Label Encoding',
    description: 'Converting categorical labels to numerical format for ML processing',
  },
  {
    id: 4,
    title: 'Min-Max Scaling',
    description: 'Normalizing features to [0,1] range for optimal model performance',
  },
  {
    id: 5,
    title: 'Oversampling',
    description: 'SMOTE technique for handling class imbalance in attack types',
  },
  {
    id: 6,
    title: 'XGBoost Feature Selection',
    description: 'Gradient boosting algorithm for identifying top 20 most important features',
  },
  {
    id: 7,
    title: 'Top 20 Features',
    description: 'Selected high-impact features for deep learning models',
  },
  {
    id: 8,
    title: 'CNN & RNN Models',
    description: 'Deep learning architectures trained on selected features',
  },
  {
    id: 9,
    title: 'Intrusion Detection',
    description: 'Real-time classification of network traffic',
  },
  {
    id: 10,
    title: 'Prediction',
    description: 'Final output with threat level and recommendations',
  },
];

export const teamInfo = {
  projectTitle: 'Real-Time Intrusion Detection in IoT Network Using XGBoost-Based Feature Selection and Deep Neural Networks',
  student: {
    name: 'Your Name',
    registration: 'REG-2024-XXXX',
    email: 'student@university.edu',
  },
  guide: {
    name: 'Dr. Guide Name',
    designation: 'Associate Professor',
    department: 'Department of Computer Science',
  },
  institution: {
    name: 'University Name',
    department: 'Department of Computer Science and Engineering',
    address: 'University Address, City, State - PIN',
  },
  academic: {
    course: 'B.Tech Computer Science',
    year: '2024-2025',
    semester: 'Final Year',
  },
};
