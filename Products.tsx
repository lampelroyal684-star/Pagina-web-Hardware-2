import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { useState } from "react";
import { Cpu, MemoryStick, HardDrive, Box, Monitor, Zap } from "lucide-react";

const categories = [
  { id: "all", name: "Todos", icon: Zap },
  { id: "ram", name: "Memoria RAM", icon: MemoryStick },
  { id: "gpu", name: "Tarjetas Gráficas", icon: Monitor },
  { id: "cpu", name: "Procesadores", icon: Cpu },
  { id: "storage", name: "Almacenamiento", icon: HardDrive },
  { id: "case", name: "Torres", icon: Box },
];

const products = [
  {
    id: 1,
    name: "HyperRAM DDR5 RGB",
    category: "ram",
    categoryLabel: "MEMORIA RAM",
    price: "$199",
    mainImage: "https://images.unsplash.com/photo-1758577675588-c5bbbbbf8e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBSQU0lMjBtZW1vcnklMjBzdGlja3N8ZW58MXx8fHwxNzYyNjI4NTM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1751887687523-bd5aa55a8c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMFJBTSUyMGluc3RhbGxlZCUyMG1vdGhlcmJvYXJkfGVufDF8fHx8MTc2MjYyODU0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1609980829283-b8de7d211574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBQQyUyMGludGVyaW9yJTIwUkdCfGVufDF8fHx8MTc2MjYyODUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["32GB (2x16GB) DDR5", "6400 MHz", "RGB Dinámico", "Latencia CL32", "Compatible Intel/AMD"],
    description: "Memoria RAM de alto rendimiento con iluminación RGB totalmente personalizable. Diseñada para gamers y creadores de contenido que buscan el máximo desempeño. Disipadores de calor premium que mantienen temperaturas óptimas incluso bajo carga extrema.",
    rating: 4.9,
  },
  {
    id: 2,
    name: "UltraGPU RTX 4090",
    category: "gpu",
    categoryLabel: "TARJETA GRÁFICA",
    price: "$1,299",
    mainImage: "https://images.unsplash.com/photo-1540761567564-d7839d2611b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSVFglMjA0MDkwJTIwZ3JhcGhpY3MlMjBjYXJkfGVufDF8fHx8MTc2MjYyOTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1741392075956-b0dc9adc60a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHUFUlMjBncmFwaGljcyUyMGNhcmQlMjBpbnN0YWxsZWR8ZW58MXx8fHwxNzYyNjI4NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1745223676002-b881b2a19089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBncmFwaGljcyUyMGNhcmQlMjBkZXRhaWx8ZW58MXx8fHwxNzYyNjI4NTM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["24GB GDDR6X", "Ray Tracing 3.0", "DLSS 3.5", "Boost Clock 2.5 GHz", "3x DisplayPort, 1x HDMI"],
    description: "La tarjeta gráfica más poderosa del mercado. Con arquitectura Ada Lovelace, ofrece un rendimiento sin precedentes en juegos 4K y creación de contenido. Sistema de refrigeración triple ventilador ultra silencioso.",
    rating: 5.0,
  },
  {
    id: 3,
    name: "ProCore i9-14900K",
    category: "cpu",
    categoryLabel: "PROCESADOR",
    price: "$699",
    mainImage: "https://images.unsplash.com/photo-1593955654387-9dcbc8ef8071?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbnRlbCUyMGk5JTIwcHJvY2Vzc29yJTIwY2hpcHxlbnwxfHx8fDE3NjI2Mjk3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1625633979481-bcbaa10165f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBtb3RoZXJib2FyZCUyMGNsb3NldXB8ZW58MXx8fHwxNzYyNjI4NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1573812188643-5fdb8da87b95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBwcm9jZXNzb3IlMjBDUFV8ZW58MXx8fHwxNzYyNjI3MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["24 Núcleos (8P+16E)", "5.8 GHz Turbo Max", "36MB Intel Smart Cache", "125W Base TDP", "Socket LGA1700"],
    description: "Procesador de 14ª generación diseñado para gaming extremo y multitarea intensiva. Arquitectura híbrida con núcleos de rendimiento y eficiencia para optimizar cada tarea. Compatible con DDR5 y PCIe 5.0.",
    rating: 4.8,
  },
  {
    id: 4,
    name: "Elite Z790 Gaming",
    category: "motherboard",
    categoryLabel: "PLACA BASE",
    price: "$449",
    mainImage: "https://images.unsplash.com/photo-1650526569688-4a655df65834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBtb3RoZXJib2FyZCUyMFJHQnxlbnwxfHx8fDE3NjI2Mjk3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1625633979481-bcbaa10165f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBtb3RoZXJib2FyZCUyMGNsb3NldXB8ZW58MXx8fHwxNzYyNjI4NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1609980829283-b8de7d211574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBQQyUyMGludGVyaW9yJTIwUkdCfGVufDF8fHx8MTc2MjYyODUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["Socket LGA1700", "PCIe 5.0 x16", "DDR5 7200+ MHz", "WiFi 7 + Bluetooth 5.4", "RGB Fusion 2.0"],
    description: "Placa madre premium con las últimas tecnologías para gaming. Diseño de alimentación robusto con 18+1+2 fases para overclocking extremo. Sistema de enfriamiento integrado en VRM y chipset.",
    rating: 4.7,
  },
  {
    id: 5,
    name: "SpeedSSD NVMe Gen5",
    category: "storage",
    categoryLabel: "ALMACENAMIENTO",
    price: "$299",
    mainImage: "https://images.unsplash.com/photo-1760623227551-2eae8f9cb675?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBTU0QlMjBzdG9yYWdlfGVufDF8fHx8MTc2MjYyNzE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1625633979481-bcbaa10165f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBtb3RoZXJib2FyZCUyMGNsb3NldXB8ZW58MXx8fHwxNzYyNjI4NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["2TB NVMe Gen5", "12,400 MB/s Lectura", "11,800 MB/s Escritura", "Disipador RGB Incluido", "5 años garantía"],
    description: "El almacenamiento más rápido disponible. PCIe Gen5 x4 para velocidades extremas que reducen tiempos de carga a segundos. Perfecto para gaming y edición de video 8K. Incluye disipador térmico con RGB.",
    rating: 4.9,
  },
  {
    id: 6,
    name: "TitanCase RGB Pro",
    category: "case",
    categoryLabel: "TORRE",
    price: "$349",
    mainImage: "https://images.unsplash.com/photo-1760708825878-9e7ecf31565a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBQQyUyMGNhc2UlMjB0b3dlcnxlbnwxfHx8fDE3NjI2Mjk3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    galleryImages: [
      "https://images.unsplash.com/photo-1620050506248-fbdd178e38ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSR0IlMjBnYW1pbmclMjBQQyUyMGJ1aWxkfGVufDF8fHx8MTc2MjYyODUzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1609980829283-b8de7d211574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBQQyUyMGludGVyaW9yJTIwUkdCfGVufDF8fHx8MTc2MjYyODUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1762184427735-a47a90cf46fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBQQyUyMGNhc2UlMjBSR0IlMjBsaWdodGluZ3xlbnwxfHx8fDE3NjI2Mjg1Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    specs: ["Cristal Templado 4mm", "10 Ventiladores RGB", "Soporte E-ATX", "Controller RGB Integrado", "USB-C Frontal"],
    description: "Gabinete premium con diseño minimalista y máximo flujo de aire. Panel lateral de cristal templado para mostrar tu build. Incluye 10 ventiladores RGB ARGB pre-instalados con controlador. Espacio para radiadores de hasta 420mm.",
    rating: 4.6,
  },
];

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      <section id="products" className="relative py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />

        <div className="relative container mx-auto px-6">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full text-red-500 text-sm tracking-wider">
                CATÁLOGO PREMIUM
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-6xl text-white mb-6"
            >
              Hardware de
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
                Alta Gama
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg"
            >
              Explora nuestra colección de componentes gaming premium
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
                    selectedCategory === cat.id
                      ? "bg-gradient-to-r from-red-600 to-red-700 border-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                      : "bg-black/40 border-red-500/20 text-gray-400 hover:border-red-500/50 hover:text-red-500"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.categoryLabel}
                price={product.price}
                image={product.mainImage}
                specs={product.specs.slice(0, 3)}
                rating={product.rating}
                index={index}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </>
  );
}