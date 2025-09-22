import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import Button from '../components/Button';
import { Input, TextArea, Select } from '../components/FormComponents';
import { fadeIn } from '../utils/motionVariants';

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    // In a real application, you would send this data to a backend server.
    // For this example, we'll just simulate a successful submission.
    setIsSubmitted(true);
    reset(); // Clear form fields
    setTimeout(() => setIsSubmitted(false), 5000); // Hide success message after 5 seconds
  };

  const serviceOptions = [
    { value: '', label: 'Pilih Layanan' },
    { value: 'learn_web_dev', label: 'Belajar Membuat Website Sendiri' },
    { value: 'designer_referral', label: 'Cari Referensi Desainer Web' },
    { value: 'consultation', label: 'Konsultasi Umum' },
    { value: 'other', label: 'Lainnya' },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        variants={fadeIn('down', 'tween', 0.2, 0.6)}
        initial="hidden"
        animate="show"
        className="text-4xl font-bold text-center text-gray-900 mb-12"
      >
        Hubungi Nyai
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          variants={fadeIn('right', 'tween', 0.4, 0.6)}
          initial="hidden"
          animate="show"
          className="bg-white p-8 rounded-lg shadow-xl"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Kirim Pesan kepada Kami</h2>
          {isSubmitted && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
              <strong className="font-bold">Terima kasih!</strong>
              <span className="block sm:inline"> Pesan Anda telah terkirim. Nyai akan segera menghubungi Anda.</span>
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              id="name"
              label="Nama Lengkap"
              type="text"
              placeholder="Nama Anda"
              register={register('name', { required: 'Nama lengkap wajib diisi' })}
              error={errors.name}
            />
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="email@contoh.com"
              register={register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Alamat email tidak valid',
                },
              })}
              error={errors.email}
            />
            <Select
              id="service"
              label="Layanan yang Diminati"
              options={serviceOptions}
              register={register('service', { required: 'Pilih layanan yang diminati' })}
              error={errors.service}
            />
            <TextArea
              id="message"
              label="Pesan Anda"
              placeholder="Tulis pesan Anda di sini..."
              register={register('message', { required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } })}
              error={errors.message}
            />
            <Button type="submit" className="w-full mt-4">Kirim Pesan</Button>
          </form>
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          variants={fadeIn('left', 'tween', 0.4, 0.6)}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Info */}
          <div className="bg-white p-8 rounded-lg shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Informasi Kontak</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center">
                <Mail size={24} className="text-primary mr-3" />
                <span>info@nyaiwebsolutions.com</span>
              </li>
              <li className="flex items-center">
                <Phone size={24} className="text-primary mr-3" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-start">
                <MapPin size={24} className="text-primary mr-3 flex-shrink-0 mt-1" />
                <span>Jl. Contoh No. 123, Kel. Digital, Kec. Inovasi, Jakarta, 12345, Indonesia</span>
              </li>
            </ul>
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Ikuti Kami</h3>
              <div className="flex space-x-6">
                <a href="#" aria-label="Facebook" className="text-gray-600 hover:text-primary transition-colors duration-300">
                  <Facebook size={28} />
                </a>
                <a href="#" aria-label="Twitter" className="text-gray-600 hover:text-primary transition-colors duration-300">
                  <Twitter size={28} />
                </a>
                <a href="#" aria-label="Instagram" className="text-gray-600 hover:text-primary transition-colors duration-300">
                  <Instagram size={28} />
                </a>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white p-4 rounded-lg shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Lokasi Kami</h2>
            <div className="w-full h-64 bg-gray-200 rounded-md flex items-center justify-center text-gray-500">
              <p>Peta Lokasi (Placeholder)</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;