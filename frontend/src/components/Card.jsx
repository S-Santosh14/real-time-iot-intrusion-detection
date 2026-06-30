import { motion } from 'framer-motion';
import { cn } from '../utils/helpers';

export function Card({ children, className, hover = true, glow = false, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'glass-card p-6 relative overflow-hidden',
        glow && 'neon-glow',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({ title, value, subtitle, icon, trend, color = 'accent' }) {
  const colorClasses = {
    accent: 'text-accent-400',
    primary: 'text-primary-400',
    success: 'text-success-400',
    warning: 'text-warning-400',
    danger: 'text-danger-400',
  };

  return (
    <Card className="group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className={`text-3xl font-bold ${colorClasses[color]} group-hover:text-glow transition-all`}>
            {value}
          </p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
        </div>
        {icon && (
          <div className="feature-icon">
            <span className={colorClasses[color]}>{icon}</span>
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <span
            className={`text-xs ${
              trend > 0 ? 'text-success-400' : 'text-danger-400'
            }`}
          >
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
          <span className="text-gray-500 text-xs">vs last week</span>
        </div>
      )}
    </Card>
  );
}

export function FeatureCard({ title, description, icon, color = 'accent' }) {
  const colorClasses = {
    accent: 'text-accent-400 border-accent-400/30',
    primary: 'text-primary-400 border-primary-400/30',
    success: 'text-success-400 border-success-400/30',
  };

  return (
    <Card>
      <div className={`feature-icon mb-4 ${colorClasses[color]}`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </Card>
  );
}
