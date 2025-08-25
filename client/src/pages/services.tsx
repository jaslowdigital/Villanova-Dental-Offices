import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Award, 
  Users, 
  Parentheses, 
  Baby, 
  Heart,
  Shield,
  Zap,
  Clock,
  CheckCircle 
} from "lucide-react";
import { FaTooth } from "react-icons/fa";
import { GiTooth } from "react-icons/gi";
import { MdLocalHospital } from "react-icons/md";

export default function Services() {
  const services = [
    {
      name: "General Dentistry & Tooth Care",
      description: "Comprehensive oral health and tooth care for the entire family",
      icon: GiTooth,
      image: "https://images.unsplash.com/photo-1609840112855-9ab5ad8f66e4?w=400&h=250&fit=crop",
      procedures: ["Routine Cleanings", "Dental Examinations", "Fillings", "Crowns & Bridges", "Root Canal Therapy", "Extractions"],
      benefits: ["Preventive care to avoid major dental issues", "Early detection of oral health problems", "Personalized treatment plans"]
    },
    {
      name: "Cosmetic Dentistry & Teeth Enhancement",
      description: "Transform your smile and teeth with our aesthetic dental treatments",
      icon: Award,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      procedures: ["Teeth Whitening", "Porcelain Veneers", "Cosmetic Bonding", "Smile Makeovers", "Gum Contouring"],
      benefits: ["Boost confidence with a beautiful smile", "Natural-looking results", "Minimally invasive procedures"]
    },
    {
      name: "Dental Implants & Tooth Replacement",
      description: "Permanent dental solutions for missing teeth and tooth replacement",
      icon: Users,
      image: "https://images.unsplash.com/photo-1605684954998-685c79d6a018?w=400&h=250&fit=crop",
      procedures: ["Single Tooth Implants", "Multiple Implants", "All-on-4 Treatment", "Implant-Supported Dentures"],
      benefits: ["Permanent tooth replacement", "Preserve jawbone structure", "Natural look and feel"]
    },
    {
      name: "Orthodontics & Teeth Straightening",
      description: "Straighten teeth for optimal dental function and beautiful teeth aesthetics",
      icon: Parentheses,
      image: null,
      procedures: ["Traditional Braces", "Invisalign Clear Aligners", "Retainers", "Orthodontic Consultations"],
      benefits: ["Improved bite function", "Enhanced facial aesthetics", "Easier cleaning and maintenance"]
    },
    {
      name: "Oral Surgery & Tooth Extraction",
      description: "Surgical dental procedures for complex dental and tooth conditions",
      icon: Heart,
      image: null,
      procedures: ["Wisdom Tooth Removal", "Tooth Extractions", "Oral Pathology", "Bone Grafting", "Sinus Lifts"],
      benefits: ["Relief from pain and discomfort", "Prevention of complications", "Improved oral health"]
    },
    {
      name: "Pediatric Dentistry & Children's Teeth",
      description: "Specialized dental and tooth care for children and adolescents",
      icon: Baby,
      image: null,
      procedures: ["Children's Cleanings", "Fluoride Treatments", "Sealants", "Space Maintainers", "Early Orthodontic Assessment"],
      benefits: ["Kid-friendly environment", "Prevention-focused care", "Building positive dental experiences"]
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Advanced Technology",
      description: "State-of-the-art equipment for precise diagnosis and treatment"
    },
    {
      icon: Zap,
      title: "Pain-Free Procedures",
      description: "Modern techniques and sedation options for comfortable treatment"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Extended hours and weekend appointments available"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-dental-blue to-dental-dark text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="services-hero-title">
              Comprehensive Dental & Tooth Care Services
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8" data-testid="services-hero-description">
              From preventive tooth care to complex dental treatments, we provide complete dental and tooth care services 
              using the latest dental technology and techniques for optimal dental health outcomes.
            </p>
            <Link href="/contact" data-testid="services-hero-cta">
              <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                Schedule Your Consultation
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6" data-testid={`feature-${index}`}>
                  <div className="w-16 h-16 bg-dental-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-dental-dark">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              {services.map((service, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`service-card-${index}`}>
                  {service.image && (
                    <div className="h-64 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        data-testid={`service-image-${index}`}
                      />
                    </div>
                  )}
                  
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-dental-blue rounded-full flex items-center justify-center mr-4">
                        <service.icon className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-dental-dark" data-testid={`service-title-${index}`}>
                          {service.name}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-gray-600 text-lg" data-testid={`service-description-${index}`}>
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-dental-dark mb-3">Procedures & Treatments:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {service.procedures.map((procedure, procIndex) => (
                            <div key={procIndex} className="flex items-center text-sm text-gray-600" data-testid={`service-procedure-${index}-${procIndex}`}>
                              <CheckCircle className="w-4 h-4 text-dental-green mr-2 flex-shrink-0" />
                              {procedure}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-dental-dark mb-3">Benefits:</h4>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-start text-sm text-gray-600" data-testid={`service-benefit-${index}-${benefitIndex}`}>
                              <CheckCircle className="w-4 h-4 text-dental-green mr-2 mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Link href="/contact" data-testid={`service-cta-${index}`}>
                        <Button className="w-full bg-dental-blue hover:bg-dental-dark text-white">
                          Learn More About {service.name}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-dental-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6" data-testid="services-cta-title">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto" data-testid="services-cta-description">
              Schedule a consultation today to discuss your dental needs and discover how our comprehensive services can help you achieve optimal oral health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="services-cta-schedule">
                <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                  Schedule Consultation
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-dental-blue px-8 py-4 text-lg font-semibold"
                data-testid="services-cta-call"
              >
                Call (610) 555-0123
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
