import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  category: string;
  price: string;
  image: string;
  specs: string[];
  rating: number;
  index: number;
  onClick: () => void;
}

export function ProductCard({
  name,
  category,
  price,
  image,
  specs,
  rating,
  index,
  onClick,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      <div className="relative bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-sm border border-red-500/10 rounded-2xl overflow-hidden hover:border-red-500/30 transition-all duration-500">
        {/* Hover Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10" />
        </div>

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-black/40">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-sm border border-red-500/30 rounded-full text-red-500 text-xs tracking-wider">
            {category}
          </div>

          {/* Rating */}
          <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-black/60 backdrop-blur-sm border border-red-500/30 rounded-full">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-white text-xs">{rating}</span>
          </div>

          {/* Quick View Text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="px-4 py-2 bg-red-500/90 text-white rounded-lg backdrop-blur-sm">
              Ver detalles
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6 space-y-4">
          <div>
            <h3 className="text-white text-xl mb-2">{name}</h3>
            <ul className="space-y-1">
              {specs.map((spec, i) => (
                <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-red-500 rounded-full" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-red-500/10">
            <div>
              <div className="text-gray-400 text-xs">Precio</div>
              <div className="text-white text-2xl">{price}</div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                // Add to cart logic
              }}
              className="p-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-shadow"
            >
              <ShoppingCart className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Animated Border Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(220,38,38,0.3), transparent)",
          }}
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </div>
    </motion.div>
  );
}