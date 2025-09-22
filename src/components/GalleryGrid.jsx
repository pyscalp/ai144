import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { galleryImages } from '../utils/imagePlaceholders';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import { X } from 'lucide-react';

/**
 * Displays a grid of gallery images with fade-in animations and a simple lightbox.
 * @param {object} props - Component props.
 * @param {string} [props.category='all'] - Filter category (not implemented for placeholders, but structure exists).
 */
function GalleryGrid({ category = 'all' }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  const filteredImages = galleryImages.filter(img => category === 'all' || img.category === category); // category filtering not active for placeholders

  return (
    <motion.div
      variants={staggerContainer(0.1, 0.2)}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredImages.map((image, index) => (
        <motion.div
          key={image.id}
          variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
          className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg"
          onClick={() => openLightbox(image)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-lg font-semibold text-center p-4">{image.alt}</p>
          </div>
        </motion.div>
      ))}

      {lightboxOpen && selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-3xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside image
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white bg-gray-800 rounded-full p-2 hover:bg-gray-700 transition-colors duration-200 z-10"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <div className="p-4 bg-dark text-white text-center">
              <p className="font-semibold">{selectedImage.alt}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default GalleryGrid;