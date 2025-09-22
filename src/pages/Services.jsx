import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { Lightbulb, Users, Check, X, ArrowRight } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

function Services() {
  const serviceCards = [
    {
      id: 1,
      title: 'Belajar Membuat Website Sendiri',
      description: 'Panduan komprehensif untuk Kakak yang ingin menguasai dasar-dasar web development dan membangun website impian secara mandiri.',
      icon: Lightbulb,
      features: [
        'Modul pembelajaran interaktif',
        'Studi kasus praktis',
        'Dukungan komunitas',
        'Akses ke template gratis',
      ],
      price: 'Mulai dari Rp 150.000/bulan',
      cta: 'Mulai Belajar',
      ctaLink: '/contact?service=learn_web_dev',
    },
    {
      id: 2,
      title: 'Referensi Desainer Web Profesional',
      description: 'Nyai akan membantu Kakak menemukan desainer web terbaik yang sesuai dengan anggaran dan gaya proyek Kakak.',
      icon: Users,
      features: [
        'Kurasi desainer terverifikasi',
        'Penyesuaian dengan kebutuhan spesifik',
        'Proses seleksi yang efisien',
        'Garansi kepuasan',
      ],
      price: 'Gratis (biaya desainer terpisah)',
      cta: 'Cari Desainer',
      ctaLink: '/contact?service=designer_referral',
    },
  ];

  const featuresList = [
    { id: 1, title: 'Fleksibilitas Pilihan', description: 'Pilih jalur yang paling sesuai untuk Anda: belajar mandiri atau dibantu profesional.', icon: Check },
    { id: 2, title: 'Kualitas Terjamin', description: 'Kami memastikan kualitas materi pembelajaran dan rekomendasi desainer terbaik.', icon: Check },
    { id: 3, title: 'Dukungan Berkelanjutan', description: 'Tim Nyai siap membantu Kakak di setiap langkah perjalanan digital Anda.', icon: Check },
    { id: 4, title: 'Solusi Kustom', description: 'Setiap rekomendasi dan panduan disesuaikan untuk memenuhi kebutuhan unik Anda.', icon: Check },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        variants={fadeIn('down', 'tween', 0.2, 0.6)}
        initial="hidden"
        animate="show"
        className="text-4xl font-bold text-center text-gray-900 mb-12"
      >
        Layanan Kami
      </motion.h1>

      <motion.p
        variants={fadeIn('up', 'tween', 0.4, 0.6)}
        initial="hidden"
        animate="show"
        className="text-lg text-gray-600 text-center mb-10 max-w-2xl mx-auto"
      >
        Nyai Web Solutions menawarkan dua jalur utama untuk membantu Kakak memiliki website impian: belajar mandiri atau dibantu desainer profesional.
      </motion.p>

      {/* Service Cards */}
      <motion.section
        variants={staggerContainer(0.1, 0.3)}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
      >
        {serviceCards.map((service, index) => (
          <Card key={service.id} variants={fadeIn('up', 'spring', index * 0.1, 0.75)} className="flex flex-col justify-between">
            <div>
              <service.icon size={48} className="text-primary mb-4" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">{service.title}</h2>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <Check size={20} className="text-secondary mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-6 border-t border-gray-200">
              <p className="text-xl font-bold text-primary mb-4">{service.price}</p>
              <Link to={service.ctaLink}>
                <Button variant="primary" className="w-full">
                  {service.cta} <ArrowRight size={20} className="inline-block ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </motion.section>

      {/* Why Choose Us / Features */}
      <motion.section
        variants={staggerContainer(0.1, 0.3)}
        initial="hidden"
        animate="show"
        className="bg-light p-8 rounded-lg shadow-inner"
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Mengapa Memilih Nyai Web Solutions?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresList.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <feature.icon size={48} className="text-emerald-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default Services;