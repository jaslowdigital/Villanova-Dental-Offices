import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-dental-blue to-dental-dark text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="hero-title">
              Your Trusted <span className="text-dental-green">Teeth & Dental</span> Care in Villanova
            </h1>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed" data-testid="hero-description">
              Experience exceptional tooth and dental care at our state-of-the-art dental office located in the heart of Villanova, PA. 
              Serving the Main Line community with comprehensive dental and tooth care services for the whole family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" data-testid="button-schedule-consultation">
                <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                  Schedule Consultation
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-dental-blue px-8 py-4 text-lg font-semibold"
                data-testid="button-call-now"
              >
                Call Now: (610) 555-0123
              </Button>
            </div>
            <div className="flex items-center mt-8 space-x-8 text-blue-100">
              <div className="flex items-center" data-testid="hero-location">
                <MapPin className="text-dental-green mr-2" />
                <span>Near Villanova University</span>
              </div>
              <div className="flex items-center" data-testid="hero-hours">
                <Clock className="text-dental-green mr-2" />
                <span>Extended Hours Available</span>
              </div>
            </div>
          </div>
          <div className="lg:text-right">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern dental office interior with natural lighting and contemporary design" 
              className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto lg:mx-0"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
