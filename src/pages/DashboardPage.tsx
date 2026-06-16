import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import OccupancyChart from '../components/OccupancyChart';
import RevenueChart from '../components/RevenueChart';
import PropertyGrid from '../components/PropertyGrid';
import ActivityFeed from '../components/ActivityFeed';
import MigrationBanner from '../components/MigrationBanner';
import { stats } from '../data/mockData';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#007BFF]/10 blur-3xl" />
        <div className="absolute -right-40 top-60 h-80 w-80 rounded-full bg-[#7B1FA2]/10 blur-3xl" />
        <div className="absolute bottom-20 left-1/3 h-72 w-72 rounded-full bg-[#40E0D0]/10 blur-3xl" />
      </div>

      <Header activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="relative mx-auto max-w-7xl px-4 pb-8 pt-28 sm:px-6 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-white via-[#40E0D0] to-[#007BFF] bg-clip-text text-transparent">
              Tableau de bord
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Pilotez votre patrimoine immobilier en temps reel
          </p>
        </motion.div>

        <div className="mb-8">
          <MigrationBanner />
        </div>

        <AnimatePresence mode="wait">
          {activeSection === 'overview' && (
            <motion.div
              key="overview"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-8"
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                  <StatCard key={stat.id} {...stat} index={i} />
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <OccupancyChart />
                <RevenueChart />
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Biens recents</h3>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="text-sm text-[#40E0D0] hover:underline"
                    >
                      Voir tout
                    </motion.button>
                  </div>
                  <PropertyGrid />
                </div>
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-white">Activite recente</h3>
                  <ActivityFeed />
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'properties' && (
            <motion.div
              key="properties"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">Portefeuille immobilier</h2>
                  <p className="text-sm text-slate-400">247 biens geres sur 12 sites</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-5 py-2.5 text-sm font-semibold"
                >
                  Ajouter un bien
                </motion.button>
              </div>
              <PropertyGrid />
            </motion.div>
          )}

          {activeSection === 'analytics' && (
            <motion.div
              key="analytics"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-white">Analytique avancee</h2>
                <p className="text-sm text-slate-400">Indicateurs de performance et tendances</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                  <StatCard key={`analytics-${stat.id}`} {...stat} index={i} />
                ))}
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <OccupancyChart />
                <RevenueChart />
              </div>
            </motion.div>
          )}

          {activeSection === 'activity' && (
            <motion.div
              key="activity"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-white">Journal d activite</h2>
                <p className="text-sm text-slate-400">Suivi en temps reel des operations</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6">
                <ActivityFeed />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
