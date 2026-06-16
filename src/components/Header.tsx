import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navItems } from '../data/mockData';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
}

const menuDropdowns: Record<string, string[]> = {
  overview: ['Tableau de bord', 'Indicateurs cles', 'Alertes'],
  properties: ['Liste des biens', 'Ajouter un bien', 'Cartographie'],
  analytics: ['Rapports', 'Export PDF', 'Tendances'],
  activity: ['Journal', 'Notifications', 'Historique'],
};

export default function Header({ activeSection, onSectionChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const handleNav = (id: string) => {
    onSectionChange(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 backdrop-blur-xl sm:px-6"
        >
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]"
            >
              <span className="text-sm font-black text-slate-900">PMS</span>
            </motion.div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white">Logiciel PMS</p>
              <p className="text-xs text-slate-400">Gestion immobiliere</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <motion.button
                  onClick={() => handleNav(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007BFF]/30 to-[#7B1FA2]/30"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>

                <AnimatePresence>
                  {hoveredNav === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-slate-900/95 shadow-2xl backdrop-blur-xl"
                    >
                      {menuDropdowns[item.id]?.map((sub, i) => (
                        <motion.button
                          key={sub}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="block w-full px-4 py-2.5 text-left text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-[#40E0D0]"
                        >
                          {sub}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="hidden items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 sm:flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-400">Migration 62%</span>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-4 py-2 text-sm font-semibold text-white sm:block"
            >
              Nouveau bien
            </motion.button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white lg:hidden"
              aria-label="Menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl lg:hidden"
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(item.id)}
                className={`block w-full px-5 py-3.5 text-left text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-[#007BFF]/20 to-[#7B1FA2]/20 text-white'
                    : 'text-slate-400'
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
