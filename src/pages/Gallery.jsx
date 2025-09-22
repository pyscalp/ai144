import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';
import Button from '../components/Button';
import { fadeIn } from '../utils/motionVariants';

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all'); // Not fully implemented for placeholders, but structure exists

  const categories = [
    { name: 'All', value: 'all' },
    { name: 'E-commerce', value: 'ecommerce' },
    { name: 'Corporate', value: 'corporate' },
    { name: 'Portfolios', value: 'portfolios' },
    { name: 'Blogs', value: 'blogs' },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        variants={fadeIn('down', 'tween', 0.2, 0.6)}
        initial="hidden"
        animate="show"
        className="text-4xl font-bold text-center text-gray-900 mb-12"
      >
        Galeri Proyek Kami
      </motion.h1>

      <motion.p
        variants={fadeIn('up', 'tween', 0.4, 0.6)}
        initial="hidden"
        animate="show"
        className="text-lg text-gray-600 text-center mb-10 max-w-2xl mx-auto"
      >
        Lihatlah beberapa contoh proyek website yang telah kami bantu wujudkan, baik melalui pembelajaran mandiri maupun dengan bantuan desainer profesional.
      </motion.p>

      {/* Category Filter (Placeholder functionality) */}
      <motion.div
        variants={fadeIn('up', 'tween', 0.6, 0.6)}
        initial="hidden"
        animate="show"
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={activeCategory === cat.value ? 'primary' : 'outline'}
            onClick={() => setActiveCategory(cat.value)}
            className={activeCategory === cat.value ? '' : 'border-gray-400 text-gray-600 hover:border-primary hover:text-primary'}
          >
            {cat.name}
          </Button>
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <GalleryGrid category={activeCategory} />
    </div>
  );
}

export default Gallery;