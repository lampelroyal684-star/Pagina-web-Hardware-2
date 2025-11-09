import { motion } from "motion/react";
import { Github, Twitter, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative py-20 border-t border-red-500/10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-red-500 tracking-wider">TECHPOINT</h3>
            <p className="text-gray-400 text-sm">
              Hardware premium para gamers que buscan el máximo rendimiento
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-white">Productos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Memorias RAM
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Tarjetas Gráficas
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Procesadores
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Almacenamiento
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-white">Soporte</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Garantía
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Devoluciones
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-white">Newsletter</h4>
            <p className="text-gray-400 text-sm">
              Recibe las últimas novedades
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-2 bg-black/40 border border-red-500/30 rounded-lg text-white text-sm focus:outline-none focus:border-red-500/50 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-shadow"
              >
                <Mail className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-red-500/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 TechPoint. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}