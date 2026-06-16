import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  color: string;
  index: number;
}

export default function StatCard({ label, value, change, trend, color, index }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div
        className="absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-20 blur-2xl"
        style={{ background: color }}
      />
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold text-white sm:text-3xl">{value}</p>
      <div className="mt-3 flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            trend === 'up'
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/20 text-rose-400'
          }`}
        >
          {trend === 'up' ? '↑' : '↓'} {change}
        </span>
        <span className="text-xs text-slate-500">vs mois dernier</span>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ delay: 0.3 + index * 0.15, duration: 0.8 }}
      />
    </motion.div>
  );
}
