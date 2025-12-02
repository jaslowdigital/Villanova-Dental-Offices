import { Link } from "wouter";
import { Facebook, Instagram, Star, Reply } from "lucide-react";
import { FaTooth } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dental-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4" data-testid="footer-logo">
              <FaTooth className="text-dental-green mr-3 text-2xl" />
              <span className="text-2xl font-bold">Villanova Dental Offices</span>
            </div>
            <p className="text-blue-100 mb-4 max-w-md" data-testid="footer-description">
              Providing exceptional dental care to the Villanova and Main Line communities. 
              Your oral health and comfort are our top priorities.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-blue-200 hover:text-dental-green transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-blue-200 hover:text-dental-green transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-blue-200 hover:text-dental-green transition-colors"
                data-testid="social-google"
              >
                <Star className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-blue-200 hover:text-dental-green transition-colors"
                data-testid="social-yelp"
              >
                <Reply className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-100">
              <li><Link href="/" className="hover:text-dental-green transition-colors" data-testid="footer-home">Home</Link></li>
              <li><Link href="/services" className="hover:text-dental-green transition-colors" data-testid="footer-services">Services</Link></li>
              <li><Link href="/locations" className="hover:text-dental-green transition-colors" data-testid="footer-locations">Locations</Link></li>
              <li><Link href="/about" className="hover:text-dental-green transition-colors" data-testid="footer-about">About Us</Link></li>
              <li><Link href="/gallery" className="hover:text-dental-green transition-colors" data-testid="footer-gallery">Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-dental-green transition-colors" data-testid="footer-blog">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-dental-green transition-colors" data-testid="footer-contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-general">General Dentistry</a></li>
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-cosmetic">Cosmetic Dentistry</a></li>
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-implants">Dental Implants</a></li>
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-orthodontics">Orthodontics</a></li>
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-surgery">Oral Surgery</a></li>
              <li><a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-emergency">Emergency Care</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-blue-200 text-sm mb-4 md:mb-0" data-testid="footer-copyright">
              © 2024 Villanova Dental Offices. All rights reserved.
            </div>
            <div className="flex space-x-6 text-blue-200 text-sm">
              <a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-terms">Terms of Service</a>
              <a href="#" className="hover:text-dental-green transition-colors" data-testid="footer-hipaa">HIPAA Notice</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
