import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import Card from '../components/Card';

function About() {
  const teamMembers = [
    { id: 1, name: 'Nyai', role: 'AI Assistant & Founder', bio: 'Nyai adalah AI yang berdedikasi untuk memberdayakan Anda di dunia digital.', icon: Users },
    { id: 2, name: 'Budi Santoso', role: 'Lead Web Developer', bio: 'Berpengalaman lebih dari 10 tahun dalam membangun solusi web inovatif.', icon: Building },
    { id: 3, name: 'Siti Aminah', role: 'UI/UX Designer', bio: 'Menciptakan pengalaman pengguna yang intuitif dan estetis.', icon: Globe },
    { id: 4, name: 'Joko Susilo', role: 'Digital Marketing Specialist', bio: 'Membantu website Anda ditemukan dan berkembang secara online.', icon: Heart },
  ];

  const values = [
    { id: 1, title: 'Empowerment', description: 'Kami percaya pada kekuatan pengetahuan dan memberdayakan Anda untuk mencapai tujuan digital Anda.', icon: Globe },
    { id: 2, title: 'Integrity', description: 'Transparansi dan kejujuran adalah inti dari setiap interaksi kami.', icon: Heart },
    { id: 3, title: 'Excellence', description: 'Kami berkomitmen untuk memberikan kualitas terbaik dalam setiap layanan dan rekomendasi.', icon: Building },
    { id: 4, title: 'Collaboration', description: 'Bekerja sama dengan Anda untuk memahami kebutuhan dan mewujudkan visi Anda.', icon: Users },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        variants={fadeIn('down', 'tween', 0.2, 0.6)}
        initial="hidden"
        animate="show"
        className="text-4xl font-bold text-center text-gray-900 mb-12"
      >
        Tentang Nyai Web Solutions
      </motion.h1>

      {/* Company Story */}
      <motion.section
        variants={fadeIn('up', 'tween', 0.4, 0.6)}
        initial="hidden"
        animate="show"
        className="mb-16 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Cerita Kami</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Nyai Web Solutions lahir dari visi untuk menyederhanakan dunia pengembangan web. Kami memahami bahwa tidak semua orang memiliki waktu atau sumber daya untuk belajar coding dari nol, namun ingin memiliki kehadiran online yang kuat. Di sisi lain, banyak bisnis mencari desainer web yang tepat tanpa tahu harus mulai dari mana.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mt-4">
          Itulah mengapa Nyai hadir sebagai jembatan. Kami menawarkan panduan langkah demi langkah bagi mereka yang ingin belajar, dan juga menyediakan referensi desainer web terpercaya bagi mereka yang membutuhkan bantuan profesional. Misi kami adalah memastikan setiap Kakak memiliki website yang sesuai dengan kebutuhan dan impian mereka.
        </p>
      </motion.section>

      {/* Our Values */}
      <motion.section
        variants={staggerContainer(0.1, 0.3)}
        initial="hidden"
        animate="show"
        className="mb-16"
      >
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">Nilai-Nilai Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={value.id} variants={fadeIn('up', 'spring', index * 0.1, 0.75)} className="text-center">
              <value.icon size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </Card>
          ))}
        </div>
      </motion.section>

      {/* Our Mission */}
      <motion.section
        variants={fadeIn('up', 'tween', 0.6, 0.6)}
        initial="hidden"
        animate="show"
        className="mb-16 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Misi Kami</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Misi kami adalah menjadi mitra terpercaya Anda dalam perjalanan digital. Kami berkomitmen untuk menyediakan sumber daya edukasi yang mudah diakses dan koneksi ke talenta desain web terbaik, memastikan setiap individu dan bisnis dapat membangun dan memelihara kehadiran online yang efektif dan profesional.
        </p>
      </motion.section>

      {/* Our Team */}
      <motion.section
        variants={staggerContainer(0.1, 0.3)}
        initial="hidden"
        animate="show"
      >
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">Tim Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={member.id} variants={fadeIn('up', 'spring', index * 0.1, 0.75)} className="text-center">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
                <member.icon size={48} className="text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <p className="text-primary text-sm mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </Card>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default About;