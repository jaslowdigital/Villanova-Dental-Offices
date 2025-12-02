import { useRoute, Link } from "wouter";
import { MapPin, Clock, Phone, CheckCircle, ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getLocationBySlug, mainLineLocations } from "@/data/locations";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function LocationDetailPage() {
  const [, params] = useRoute("/locations/:slug");
  const slug = params?.slug || "";
  const location = getLocationBySlug(slug);

  if (!location) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-dental-dark mb-4">Location Not Found</h1>
          <p className="text-gray-600 mb-8">We couldn't find the location you're looking for.</p>
          <Link href="/locations">
            <Button className="bg-dental-blue hover:bg-dental-dark">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to All Locations
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const nearbyLocations = mainLineLocations
    .filter(loc => loc.slug !== location.slug)
    .slice(0, 4);

  const services = [
    "General Dentistry & Cleanings",
    "Cosmetic Dentistry",
    "Dental Implants",
    "Teeth Whitening",
    "Orthodontics & Invisalign",
    "Emergency Dental Care",
    "Pediatric Dentistry",
    "Root Canal Therapy"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-br from-dental-blue to-dental-dark text-white py-16">
        <div className="container mx-auto px-4">
          <Link href="/locations" className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Locations
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center mb-4">
              <MapPin className="w-8 h-8 mr-3 text-dental-green" />
              <span className="text-dental-green font-medium">{location.distance} from our office</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="location-detail-title">
              Dentist Serving {location.name}, PA
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Quality dental care for {location.name} residents at Villanova Dental Offices
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-dental-green hover:bg-emerald-600 text-white"
                  data-testid="location-schedule-button"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Appointment
                </Button>
              </Link>
              <a href="tel:+16105550123">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-dental-dark"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  (610) 555-0123
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-dental-dark mb-6">
                Your {location.name} Dentist
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                {location.description}
              </p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                At Villanova Dental Offices, we understand that choosing a dentist is an important 
                decision for you and your family. That's why we've created a welcoming environment 
                where {location.name} residents can receive comprehensive dental care using the 
                latest technology and techniques. From routine cleanings to advanced restorative 
                procedures, our experienced team is committed to helping you achieve and maintain 
                a healthy, beautiful smile.
              </p>

              <h3 className="text-2xl font-bold text-dental-dark mb-4">
                About {location.name}
              </h3>
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-dental-dark mb-3">Community Highlights</h4>
                    <ul className="space-y-2">
                      {location.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-dental-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dental-dark mb-3">ZIP Codes We Serve</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {location.zipCodes.map(zip => (
                        <span 
                          key={zip} 
                          className="bg-dental-blue/10 text-dental-blue px-3 py-1 rounded-full font-medium"
                        >
                          {zip}
                        </span>
                      ))}
                    </div>
                    {location.landmarks && (
                      <>
                        <h4 className="font-semibold text-dental-dark mb-3">Nearby Landmarks</h4>
                        <ul className="space-y-1 text-gray-700">
                          {location.landmarks.map((landmark, index) => (
                            <li key={index}>{landmark}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-dental-dark mb-4">
                Dental Services for {location.name} Residents
              </h3>
              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {services.map((service, index) => (
                  <div 
                    key={index} 
                    className="flex items-center bg-white border border-gray-200 rounded-lg p-3"
                  >
                    <CheckCircle className="w-5 h-5 text-dental-green mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>

              <Link href="/services">
                <Button variant="outline" className="border-dental-blue text-dental-blue hover:bg-dental-blue hover:text-white">
                  View All Services
                </Button>
              </Link>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-dental-dark mb-4">Visit Our Office</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-dental-green mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-dental-dark">Villanova Dental Offices</p>
                        <p className="text-gray-600">123 Lancaster Avenue</p>
                        <p className="text-gray-600">Villanova, PA 19085</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-dental-green mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-dental-dark">Office Hours</p>
                        <p className="text-gray-600">Mon-Thu: 8:00 AM - 5:00 PM</p>
                        <p className="text-gray-600">Fri: 8:00 AM - 3:00 PM</p>
                        <p className="text-gray-600">Sat-Sun: Closed</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-dental-green mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-dental-dark">Phone</p>
                        <a href="tel:+16105550123" className="text-dental-blue hover:underline">
                          (610) 555-0123
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-dental-green/10 rounded-lg p-4 mb-6">
                    <p className="text-dental-dark font-medium text-center">
                      Only {location.distance} from {location.name}!
                    </p>
                  </div>

                  <Link href="/contact">
                    <Button 
                      className="w-full bg-dental-green hover:bg-emerald-600 text-white mb-3"
                      data-testid="sidebar-schedule-button"
                    >
                      Schedule Appointment
                    </Button>
                  </Link>
                  <a href="tel:+16105550123" className="block">
                    <Button variant="outline" className="w-full border-dental-blue text-dental-blue hover:bg-dental-blue hover:text-white">
                      Call Now
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-dental-dark mb-8 text-center">
            Other Main Line Communities We Serve
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyLocations.map(loc => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer border-0 shadow">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-dental-dark">{loc.name}</h3>
                    <p className="text-sm text-dental-green">{loc.distance}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/locations">
              <Button variant="outline" className="border-dental-blue text-dental-blue hover:bg-dental-blue hover:text-white">
                View All Locations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
