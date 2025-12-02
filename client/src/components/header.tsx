import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Menu, X } from "lucide-react";
import { FaTooth } from "react-icons/fa";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navigationItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/locations", label: "Locations" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-dental-blue text-white py-2">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex items-center space-x-4 mb-1 sm:mb-0">
            <span className="flex items-center" data-testid="header-phone">
              <Phone className="w-4 h-4 mr-2" />
              (610) 555-0123
            </span>
            <span className="flex items-center" data-testid="header-email">
              <Mail className="w-4 h-4 mr-2" />
              info@villanovadentaloffices.com
            </span>
          </div>
          <div className="flex items-center" data-testid="header-address">
            <MapPin className="w-4 h-4 mr-2" />
            123 Lancaster Ave, Villanova, PA 19085
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center" data-testid="logo">
            <div className="text-2xl font-bold text-dental-dark">
              <FaTooth className="inline-block text-dental-green mr-2" />
              Villanova Dental Offices
            </div>
          </Link>

          {/* Desktop Navigation */}
          {!isMobile && (
            <ul className="flex space-x-8 items-center">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`transition-colors font-medium ${
                      location === item.href
                        ? "text-dental-blue"
                        : "text-dental-gray hover:text-dental-blue"
                    }`}
                    data-testid={`nav-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" data-testid="button-book-appointment">
                  <Button className="bg-dental-green hover:bg-emerald-600 text-white">
                    Book Appointment
                  </Button>
                </Link>
              </li>
            </ul>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-dental-gray hover:text-dental-blue"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          )}
        </div>

        {/* Mobile Navigation */}
        {isMobile && isMobileMenuOpen && (
          <div className="mt-4 border-t pt-4" data-testid="mobile-menu">
            <ul className="space-y-3">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block transition-colors font-medium py-2 ${
                      location === item.href
                        ? "text-dental-blue"
                        : "text-dental-gray hover:text-dental-blue"
                    }`}
                    data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" data-testid="mobile-button-book-appointment">
                  <Button className="w-full bg-dental-green hover:bg-emerald-600 text-white mt-4">
                    Book Appointment
                  </Button>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
