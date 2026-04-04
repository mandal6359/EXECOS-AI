'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface AnimatedStatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  color?: 'red' | 'blue' | 'green' | 'purple';
}

const colorClasses = {
  red: {
    bg: 'bg-gradient-to-br from-red-500/10 to-red-500/5',
    border: 'border-red-500/20',
    icon: 'text-red-500',
    text: 'text-red-500',
  },
  blue: {
    bg: 'bg-gradient-to-br from-blue-500/10 to-blue-500/5',
    border: 'border-blue-500/20',
    icon: 'text-blue-500',
    text: 'text-blue-500',
  },
  green: {
    bg: 'bg-gradient-to-br from-green-500/10 to-green-500/5',
    border: 'border-green-500/20',
    icon: 'text-green-500',
    text: 'text-green-500',
  },
  purple: {
    bg: 'bg-gradient-to-br from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/20',
    icon: 'text-purple-500',
    text: 'text-purple-500',
  },
};

export function AnimatedStatCard({
  icon: Icon,
  label,
  value,
  change,
  isPositive,
  color = 'red',
}: AnimatedStatCardProps) {
  const colors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}
      className={`relative overflow-hidden rounded-2xl border ${colors.border} ${colors.bg} p-6 backdrop-blur-sm transition-all duration-300`}
    >
      {/* Background animated gradient */}
      <motion.div
        className={`absolute inset-0 ${colors.bg} opacity-0`}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ pointerEvents: 'none' }}
      />

      <div className="relative z-10">
        {/* Header with icon and label */}
        <div className="flex items-center justify-between mb-4">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className={`p-3 rounded-full ${colors.bg} ${colors.border} border`}
          >
            <Icon className={`${colors.icon} w-5 h-5`} />
          </motion.div>
          {change && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`text-sm font-semibold ${
                isPositive ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {isPositive ? '↑' : '↓'} {change}
            </motion.span>
          )}
        </div>

        {/* Value */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-2"
        >
          <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
        </motion.div>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm text-slate-400"
        >
          {label}
        </motion.p>
      </div>

      {/* Hover gradient line */}
      <motion.div
        className={`absolute bottom-0 left-0 h-1 ${colors.bg}`}
        initial={{ width: '0%' }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
