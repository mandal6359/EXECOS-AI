'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface FeatureItemProps {
  title: string;
  description: string;
  index: number;
}

interface AnimatedFeatureListProps {
  items: Array<{ title: string; description: string }>;
  title?: string;
}

function FeatureItem({ title, description, index }: FeatureItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex gap-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: index * 0.1 + 0.2 }}
        className="flex-shrink-0 mt-1"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: 'spring', delay: index * 0.1 + 0.3 }}
          >
            <Check className="h-4 w-4 text-white" />
          </motion.div>
        </div>
      </motion.div>
      <div className="flex-1 pt-1">
        <h4 className="font-semibold text-slate-100 mb-1">{title}</h4>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
    </motion.div>
  );
}

export function AnimatedFeatureList({
  items,
  title,
}: AnimatedFeatureListProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {title && (
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-slate-100 mb-8"
        >
          {title}
        </motion.h3>
      )}

      <div className="space-y-5">
        {items.map((item, index) => (
          <FeatureItem
            key={index}
            title={item.title}
            description={item.description}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
