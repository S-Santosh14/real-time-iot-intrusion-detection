export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toLocaleString();
};

export const formatPercentage = (value, decimals = 2) => {
  return (value * 100).toFixed(decimals) + '%';
};

export const formatBytes = (bytes) => {
  if (bytes >= 1073741824) return (bytes / 1073741824).toFixed(2) + ' GB';
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(2) + ' MB';
  if (bytes >= 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return bytes + ' bytes';
};

export const getThreatColor = (level) => {
  switch (level?.toLowerCase()) {
    case 'low':
      return { bg: 'bg-success-500/20', text: 'text-success-400', border: 'border-success-500' };
    case 'medium':
      return { bg: 'bg-warning-500/20', text: 'text-warning-400', border: 'border-warning-500' };
    case 'high':
      return { bg: 'bg-danger-500/20', text: 'text-danger-400', border: 'border-danger-500' };
    case 'critical':
      return { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500' };
    default:
      return { bg: 'bg-primary-500/20', text: 'text-primary-400', border: 'border-primary-500' };
  }
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};
