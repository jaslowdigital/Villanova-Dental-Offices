import { Link } from "wouter";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mainLineLocations } from "@/data/locations";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="bg-gradient-to-br from-dental-blue to-dental-dark text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <MapPin className="w-16 h-16 mx-auto mb-6 text-dental-green" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="locations-title">
              Serving the Main Line Community
            </h1>
            <p className="text-xl text-blue-100 mb-8" data-testid="locations-subtitle">
              Villanova Dental Offices proudly provides exceptional dental care to families 
              throughout the Philadelphia Main Line. Find your community below.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center bg-white/10 rounded-lg px-4 py-2">
                <Clock className="w-5 h-5 mr-2 text-dental-green" />
                <span>Mon-Thu: 8am-5pm, Fri: 8am-3pm</span>
              </div>
              <div className="flex items-center bg-white/10 rounded-lg px-4 py-2">
                <Phone className="w-5 h-5 mr-2 text-dental-green" />
                <span>(610) 555-0123</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dental-dark mb-4">
              Main Line Communities We Serve
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From Ardmore to Malvern, we're conveniently located in the heart of the Main Line 
              to serve all surrounding communities with quality dental care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainLineLocations.map((location, index) => (
              <Card 
                key={location.slug} 
                className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md"
                data-testid={`location-card-${location.slug}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-dental-dark mb-1">
                        {location.name}
                      </h3>
                      <p className="text-dental-green font-medium text-sm">
                        {location.distance} from our office
                      </p>
                    </div>
                    <div className="bg-dental-blue/10 rounded-full p-2">
                      <MapPin className="w-5 h-5 text-dental-blue" />
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {location.description}
                  </p>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">ZIP Codes Served:</p>
                    <div className="flex flex-wrap gap-1">
                      {location.zipCodes.map(zip => (
                        <span 
                          key={zip} 
                          className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs"
                        >
                          {zip}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Link href={`/locations/${location.slug}`}>
                    <Button 
                      variant="outline" 
                      className="w-full group border-dental-blue text-dental-blue hover:bg-dental-blue hover:text-white"
                      data-testid={`location-link-${location.slug}`}
                    >
                      Learn More About {location.name}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-dental-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Your Main Line Dental Home
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Located in Villanova, we're centrally positioned to serve families from Overbrook 
              to Malvern. Our modern office combines state-of-the-art technology with a warm, 
              welcoming atmosphere.
            </p>
            <div className="bg-white/10 rounded-xl p-8 mb-8">
              <h3 className="text-xl font-semibold mb-4">Villanova Dental Offices</h3>
              <p className="text-blue-100 mb-2">123 Lancaster Avenue</p>
              <p className="text-blue-100 mb-4">Villanova, PA 19085</p>
              <p className="text-dental-green font-semibold text-lg">(610) 555-0123</p>
            </div>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-dental-green hover:bg-emerald-600 text-white px-8"
                data-testid="locations-schedule-button"
              >
                Schedule Your Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
