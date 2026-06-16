import { motion } from 'framer-motion';
import { properties } from '../data/mockData';

const statusColors: Record<string, string> = {
  Occupe: 'bg-emerald-500/20 text-emerald-400',
  Disponible: 'bg-[#007BFF]/20 text-[#007BFF]',
  Maintenance: 'bg-amber-500/20 text-amber-400',
};

export default function PropertyGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {properties.map((property, index) => (
        <motion.div
          key={property.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          whileHover={{ y: -8, scale: 1.02 }}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          <div className="relative h-40 overflow-hidden sm:h-44">
            <motion.img
              src={property.image}
              alt={property.nom}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
            <span
              className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                statusColors[property.statut] || 'bg-slate-500/20 text-slate-300'
              }`}
            >
              {property.statut}
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-white group-hover:text-[#40E0D0] transition-colors">
                  {property.nom}
                </h4>
                <p className="mt-1 text-sm text-slate-400">{property.type}</p>
              </div>
              <p className="text-lg font-bold text-[#00C9FF]">{property.loyer}</p>
            </div>
            <motion.div
              className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
