import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { fadeIn, textVariant } from '../utils/motionVariants';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-primary to-emerald-500 text-white p-4">
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTIwMCAxMjAwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0wIDBoMTIwMHYxMjAwSDBWMHptMTAwIDUwVjEwMEgyMDBWMzAwaC0xMDBWMTAwWm0xMDAgMTAwVjIwMEgyMDBWMzAwSDEwMFYyMDBabTEwMCAxMDBWMjAwSDMwMFY0MDBIMjAwVjMwMFptMTAwIDEwMFYyMDBIMzAwVjUwMEgyMDBWMzAwWm0xMDAgMTAwVjMwMEg0MDBWNjAwSDMwMFY0MDBabTEwMCAxMDBWNDAwSDUwMFY3MDBINDM0VjUwMFptMTAwIDEwMFY1MDBINjAwVjgwMEg1MDBWNjAwWm0xMDAgMTAwVjYwMEg3MDBWOTAwSDYwMFY3MDBabTEwMCAxMDBWNzAwSDgwMFYxMDAwSDcwMFY4MDBabTEwMCAxMDBWODAwSDkwMFYxMTAwSDgwMFY5MDBabTEwMCAxMDBWOTAwSDEwMDBWMjAwSDkwMFYxMDAwWm0xMDAgMTAwVjEwMDBIMTEwMFYxMjAwSDEwMDBWMTEwMFptMTAwIDEwMFYxMTAwSDEyMDBWMjAwSDExMDBWMTEwMFptLTEwMC0xMDBWMTAwMEgxMTAwVjExMDBIMTAwMFYxMDAwWm0tMTAwLTEwMFY5MDBIMTAwMFYxMDAwSDkwMFY5MDBabS0xMDAtMTAwVjgwMEg5MDBWOTAwSDgwMFY4MDBabS0xMDAtMTAwVjcwMEg4MDBWODAwSDcwMFY3MDBabS0xMDAtMTAwVjYwMEg3MDBWNzAwSDYwMFY2MDBabS0xMDAtMTAwVjUwMEg2MDBWNjAwSDUwMFY1MDBabS0xMDAtMTAwVjQwMEg1MDBVNTUwaC0xMDBWMzAwWm0tMTAwLTEwMFYzMDBINDBWNDAwSDMwMFYzMDBabS0xMDAtMTAwVjIwMEgzMDBWMzAwSDIwMFYyMDBabS0xMDAtMTAwVjEwMEgyMDBWMjAwSDEwMFYxMDBabS0xMDAtMTAwVjBoMTAwVjEwMEgwVjBaIi8+PC9zdmc+')]"
        style={{ backgroundSize: '100px 100px' }}
      ></div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h1
          variants={textVariant(0.5)}
          initial="hidden"
          animate="show"
          className="text-5xl md:text-6xl font-bold leading-tight mb-6"
        >
          <span className="block">Membangun Kehadiran Digital Anda,</span>
          <span className="block text-emerald-200">Bersama Nyai Web Solutions.</span>
        </motion.h1>
        <motion.p
          variants={fadeIn('up', 'tween', 0.8, 0.6)}
          initial="hidden"
          animate="show"
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
        >
          Apakah Kakak ingin belajar membuat website sendiri, atau mencari desainer web profesional yang tepat? Nyai siap membantu.
        </motion.p>
        <motion.div
          variants={fadeIn('up', 'tween', 1.0, 0.6)}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/services">
            <Button variant="secondary">Pelajari Layanan Kami</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">Hubungi Nyai</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;