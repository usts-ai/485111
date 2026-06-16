import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { migrationSteps } from '../data/mockData';

export default function MigrationBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#007BFF]/20 via-[#7B1FA2]/10 to-[#40E0D0]/20 p-6 backdrop-blur-xl sm:p-8"
    >
      <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#00C9FF]/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#7B1FA2]/10 blur-3xl" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#40E0D0]"
          >
            Migration WinDev → Electron + React
          </motion.span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Modernisation en cours
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            Transition progressive vers une architecture moderne avec interface React reactive, services Node.js et communication temps reel via WebSocket.
          </p>
        </div>

        <div className="w-full space-y-3 lg:max-w-sm">
          {migrationSteps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-300">{step.label}</span>
                <span className="font-semibold text-white">{step.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                  initial={{ width: 0 }}
                  animate={{ width: `${step.progress}%` }}
                  transition={{ duration: 1.2, delay: 0.4 + index * 0.15, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
