import { motion } from "motion/react";
import { ShoppingCart, Menu } from "lucide-react";

export function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 via-black/70 to-transparent backdrop-blur-md border-b border-red-500/10"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h1 className="text-red-500 tracking-wider">TECHPOINT</h1>
            </motion.div>
          </div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden md:flex items-center gap-8"
          >
            <a
              href="#products"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              Catálogo
            </a>
            <a
              href="#about"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              Sugerencias
            </a>
            <a
              href="#contact"
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              Contacto
            </a>
          </motion.nav>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button className="md:hidden p-2 text-gray-400 hover:text-red-500 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}