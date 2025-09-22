import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-dark text-gray-300 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Nyai Web Solutions</h3>
          <p className="text-sm">
            Membantu Kakak belajar membuat website sendiri atau mencarikan desainer web profesional yang cocok untuk usaha Kakak.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors duration-300"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-primary transition-colors duration-300"><Twitter size={20} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors duration-300"><Instagram size={20} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-primary transition-colors duration-300"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-primary transition-colors duration-300">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors duration-300">About Us</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors duration-300">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-primary transition-colors duration-300">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Our Services</h3>
          <ul className="space-y-2">
            <li><Link to="/services" className="hover:text-primary transition-colors duration-300">Web Development Learning</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors duration-300">Designer Referral</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors duration-300">Consultation</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors duration-300">Support & Mentoring</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-primary" />
              <span>Jl. Contoh No. 123, Jakarta, Indonesia</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-primary" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-primary" />
              <span>info@nyaiwebsolutions.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Nyai Web Solutions. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;