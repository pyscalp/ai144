import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { Users, Lightbulb, Zap } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

function Home() {
  const servicesPreview = [
    {
      id: 1,
      title: 'Belajar Mandiri',
      description: 'Panduan lengkap untuk Kakak yang ingin membangun website sendiri dari nol.',
      icon: Lightbulb,
      link: '/services',
    },
    {
      id: 2,
      title: 'Referensi Desainer',
      description: 'Nyai bantu carikan desainer web profesional yang cocok untuk kebutuhan usaha Kakak.',
      icon: Users,
      link: '/services',
    },
    {
      id: 3,
      title: 'Konsultasi & Dukungan',
      description: 'Dapatkan saran ahli dan dukungan berkelanjutan untuk proyek website Kakak.',
      icon: Zap,
      link: '/services',
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Budi Setiawan',
      title: 'Pemilik UMKM',
      quote: 'Nyai sangat membantu saya dalam memahami dasar-dasar pembuatan website. Sekarang saya bisa mengelola toko online saya sendiri!',
    },
    {
      id: 2,
      name: 'Dewi Lestari',
      title: 'Startup Founder',
      quote: 'Saya butuh desainer cepat, dan Nyai merekomendasikan yang terbaik. Hasilnya luar biasa dan sesuai ekspektasi.',
    },
    {
      id: 3,
      name: 'Andi Pratama',
      title: 'Freelancer',
      quote: 'Sumber daya pembelajaran dari Nyai sangat praktis dan mudah diikuti. Sangat direkomendasikan untuk pemula!',
    },
  ];

  return (
    <>
      <Hero />

      {/* Services Preview Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            variants={fadeIn('down', 'tween', 0.2, 0.6)}
            initial="hidden"
            animate="show"
            className="text-4xl font-bold text-gray-900 mb-8"
          >
            Bagaimana Nyai Membantu Kakak?
          </motion.h2>
          <motion.p
            variants={fadeIn('up', 'tween', 0.4, 0.6)}
            initial="hidden"
            animate="show"
            className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto"
          >
            Kami menawarkan dua jalur utama untuk mewujudkan website impian Kakak: belajar mandiri atau dibantu desainer profesional.
          </motion.p>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {servicesPreview.map((service, index) => (
              <Card key={service.id} variants={fadeIn('up', 'spring', index * 0.1, 0.75)} className="text-center">
                <service.icon size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link to={service.link}>
                  <Button variant="outline" className="mt-auto">Lihat Detail</Button>
                </Link>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            variants={fadeIn('down', 'tween', 0.2, 0.6)}
            initial="hidden"
            animate="show"
            className="text-4xl font-bold text-gray-900 mb-8"
          >
            Apa Kata Mereka?
          </motion.h2>
          <motion.p
            variants={fadeIn('up', 'tween', 0.4, 0.6)}
            initial="hidden"
            animate="show"
            className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto"
          >
            Dengar langsung dari Kakak-kakak yang telah merasakan manfaat dari Nyai Web Solutions.
          </motion.p>

          <motion.div
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.id} variants={fadeIn('up', 'spring', index * 0.1, 0.75)} className="text-left">
                <p className="text-lg italic text-gray-700 mb-4">"{testimonial.quote}"</p>
                <div className="font-semibold text-primary">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.title}</div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            variants={fadeIn('down', 'tween', 0.2, 0.6)}
            initial="hidden"
            animate="show"
            className="text-4xl font-bold mb-6"
          >
            Siap Memulai Proyek Website Kakak?
          </motion.h2>
          <motion.p
            variants={fadeIn('up', 'tween', 0.4, 0.6)}
            initial="hidden"
            animate="show"
            className="text-xl mb-8 max-w-3xl mx-auto"
          >
            Baik Kakak ingin belajar sendiri atau mencari desainer, Nyai siap membantu.
          </motion.p>
          <motion.div
            variants={fadeIn('up', 'tween', 0.6, 0.6)}
            initial="hidden"
            animate="show"
          >
            <Link to="/contact">
              <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                Hubungi Nyai Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Home;