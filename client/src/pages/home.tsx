import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Testimonials from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Award, Users, Parentheses, Baby } from "lucide-react";
import { FaTooth } from "react-icons/fa";
import { GiTooth } from "react-icons/gi";
import { MdLocalHospital } from "react-icons/md";

export default function Home() {
  const services = [
    {
      name: "General Dentistry & Tooth Care",
      description: "Comprehensive oral health and tooth care including routine teeth cleanings, dental fillings, and preventive dental treatments.",
      image: "https://images.unsplash.com/photo-1609840112855-9ab5ad8f66e4?w=400&h=250&fit=crop",
      icon: GiTooth
    },
    {
      name: "Cosmetic Dentistry & Teeth Whitening", 
      description: "Enhance your smile and teeth with veneers, professional teeth whitening, and other aesthetic dental treatments.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      icon: Award
    },
    {
      name: "Dental Implants & Tooth Replacement",
      description: "Permanent tooth replacement solutions using the latest dental implant technology for missing teeth.", 
      image: "https://images.unsplash.com/photo-1605684954998-685c79d6a018?w=400&h=250&fit=crop",
      icon: Users
    },
    {
      name: "Orthodontics & Teeth Straightening",
      description: "Traditional braces and Invisalign clear aligners for perfect teeth alignment and straight teeth.",
      image: null,
      icon: Parentheses
    },
    {
      name: "Oral Surgery & Tooth Extraction",
      description: "Wisdom tooth extraction, tooth removal, root canal therapy, and other dental surgical procedures.",
      image: null,
      icon: GiTooth
    },
    {
      name: "Pediatric Dentistry & Children's Teeth",
      description: "Specialized dental and tooth care for children's teeth in a comfortable, kid-friendly dental environment.",
      image: null,
      icon: Baby
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        <Hero />
        <Features />

        {/* Services Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-dental-dark mb-4" data-testid="services-title">
                Comprehensive Dental & Tooth Care Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="services-description">
                From routine teeth cleanings to complex dental procedures, we offer a full range of dental and tooth care services to keep your teeth, smile, and oral health in perfect condition.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow" data-testid={`service-${index}`}>
                  {service.image ? (
                    <img 
                      src={service.image} 
                      alt={service.name} 
                      className="w-full h-48 object-cover"
                      data-testid={`service-image-${index}`}
                    />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center bg-gray-100">
                      <service.icon className="w-16 h-16 text-dental-blue" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-dental-dark" data-testid={`service-title-${index}`}>
                      {service.name}
                    </h3>
                    <p className="text-gray-600 mb-4" data-testid={`service-description-${index}`}>
                      {service.description}
                    </p>
                    <Button variant="ghost" className="text-dental-blue hover:text-dental-dark p-0" data-testid={`service-learn-more-${index}`}>
                      Learn More <ArrowRight className="ml-1 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/services" data-testid="button-view-all-services">
                <Button className="bg-dental-blue hover:bg-dental-dark text-white px-8 py-4 text-lg font-semibold">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Testimonials />

        {/* Location Section */}
        <section className="py-20 bg-dental-blue text-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6" data-testid="location-title">
                  Conveniently Located in Villanova
                </h2>
                <p className="text-xl mb-8 text-blue-100" data-testid="location-description">
                  Our practice is strategically located in the heart of Villanova, Pennsylvania, making it easily accessible for patients throughout the Main Line area. Just minutes from Villanova University and major transportation routes.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center" data-testid="location-address">
                    <div className="w-6 h-6 text-dental-green mr-4">📍</div>
                    <div>
                      <div className="font-semibold">123 Lancaster Avenue</div>
                      <div className="text-blue-100">Villanova, PA 19085</div>
                    </div>
                  </div>
                  <div className="flex items-center" data-testid="location-university">
                    <div className="w-6 h-6 text-dental-green mr-4">🎓</div>
                    <div className="text-blue-100">0.5 miles from Villanova University Campus</div>
                  </div>
                  <div className="flex items-center" data-testid="location-transit">
                    <div className="w-6 h-6 text-dental-green mr-4">🚆</div>
                    <div className="text-blue-100">Walking distance to Villanova SEPTA Station</div>
                  </div>
                  <div className="flex items-center" data-testid="location-parking">
                    <div className="w-6 h-6 text-dental-green mr-4">🚗</div>
                    <div className="text-blue-100">Free parking available on-site</div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center text-gray-500" data-testid="location-map">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🗺️</div>
                    <p>Interactive Map</p>
                    <p className="text-sm">Google Maps Integration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
