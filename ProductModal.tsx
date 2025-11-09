import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, ShoppingCart, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    category: string;
    price: string;
    mainImage: string;
    galleryImages: string[];
    specs: string[];
    description: string;
    rating: number;
  } | null;
}

export function ProductModal({ isOpen, onClose, product }: ProductModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return null;

  const allImages = [product.mainImage, ...product.galleryImages];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl bg-gradient-to-b from-gray-900/95 to-black/95 backdrop-blur-xl border-2 border-red-500/30 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.3)] max-h-[90vh] overflow-hidden pointer-events-auto"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-gray-400 hover:text-red-500 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid lg:grid-cols-2 gap-8 p-8 max-h-[90vh] overflow-y-auto">
                {/* Left Side - Image Gallery */}
                <div className="space-y-4">
                  {/* Main Image */}
                  <div className="relative aspect-square bg-black/40 rounded-xl overflow-hidden border border-red-500/20">
                    <ImageWithFallback
                      src={allImages[currentImageIndex]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />

                    {/* Navigation Arrows */}
                    {allImages.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-white transition-all"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-white transition-all"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm border border-red-500/30 rounded-full text-white text-sm">
                      {currentImageIndex + 1} / {allImages.length}
                    </div>
                  </div>

                  {/* Thumbnail Gallery */}
                  <div className="grid grid-cols-4 gap-2">
                    {allImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          currentImageIndex === index
                            ? "border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.5)]"
                            : "border-red-500/20 hover:border-red-500/50"
                        }`}
                      >
                        <ImageWithFallback
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Side - Product Details */}
                <div className="space-y-6">
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full text-red-500 text-sm tracking-wider">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-white">{product.rating}</span>
                      <span className="text-gray-400 text-sm">(156 reviews)</span>
                    </div>
                  </div>

                  {/* Product Name */}
                  <h2 className="text-3xl text-white">{product.name}</h2>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specifications */}
                  <div className="space-y-3">
                    <h3 className="text-white text-lg">Especificaciones</h3>
                    <ul className="space-y-2">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-400">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-6 border-t border-red-500/20 space-y-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl text-white">{product.price}</span>
                      <span className="text-gray-400">USD</span>
                    </div>

                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-all"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        Agregar al Carrito
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-6 py-4 border-2 border-red-500/30 text-red-500 rounded-lg hover:bg-red-500/10 transition-all"
                      >
                        Comparar
                      </motion.button>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="space-y-2 pt-4 border-t border-red-500/20">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Disponibilidad:</span>
                      <span className="text-green-500">En Stock</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Envío:</span>
                      <span className="text-white">Gratis a todo el país</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Garantía:</span>
                      <span className="text-white">2 años</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
