import { motion } from 'framer-motion';

const footerLinks = {
  produit: ['Fonctionnalites', 'Tarifs', 'Integrations', 'API'],
  entreprise: ['A propos', 'Carriere', 'Blog', 'Contact'],
  legal: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
};

const socials = [
  { name: 'LinkedIn', icon: 'in' },
  { name: 'Twitter', icon: 'X' },
  { name: 'GitHub', icon: 'GH' },
  { name: 'YouTube', icon: 'YT' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#007BFF]/5" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]"
            >
              <span className="text-sm font-black text-slate-900">PMS</span>
            </motion.div>
            <p className="mb-4 text-sm leading-relaxed text-slate-400">
              Solution moderne de gestion immobiliere. Migration WinDev vers Electron et React pour une experience nouvelle generation.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-slate-300 transition-colors hover:border-[#40E0D0]/50 hover:text-[#40E0D0]"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4 }}
                      className="group inline-flex items-center text-sm text-slate-400 transition-colors hover:text-[#40E0D0]"
                    >
                      <span className="mr-2 h-1 w-1 rounded-full bg-[#40E0D0] opacity-0 transition-opacity group-hover:opacity-100" />
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
        >
          <p className="text-xs text-slate-500">
            © 2026 Logiciel PMS. Tous droits reserves.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs text-slate-500">Tous les systemes operationnels</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
