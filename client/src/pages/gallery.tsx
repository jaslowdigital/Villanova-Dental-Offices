import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "wouter";
import { useState } from "react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop",
      alt: "Modern dental treatment room with advanced equipment and comfortable chair",
      category: "Treatment Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=600&fit=crop",
      alt: "Clean and spacious dental office reception area",
      category: "Reception Area"
    },
    {
      src: "https://images.unsplash.com/photo-1609840112855-9ab5ad8f66e4?w=800&h=600&fit=crop",
      alt: "Advanced dental equipment and technology in sterile environment",
      category: "Equipment"
    },
    {
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
      alt: "Comfortable dental office waiting room with modern furniture",
      category: "Waiting Area"
    },
    {
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop",
      alt: "State-of-the-art dental operatory with digital imaging",
      category: "Digital Technology"
    },
    {
      src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop",
      alt: "Professional dental consultation room with comfortable seating",
      category: "Consultation Room"
    },
    {
      src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop",
      alt: "Dental team in professional setting",
      category: "Our Team"
    },
    {
      src: "https://images.unsplash.com/photo-1605684954998-685c79d6a018?w=800&h=600&fit=crop",
      alt: "Modern dental implant equipment and tools",
      category: "Surgical Suite"
    },
    {
      src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
      alt: "Cosmetic dentistry setup and whitening equipment",
      category: "Cosmetic Suite"
    }
  ];

  const categories = ["All", ...Array.from(new Set(galleryImages.map(img => img.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-dental-blue to-dental-dark text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="gallery-hero-title">
              Our Modern <span className="text-dental-green">Dental Facility</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8" data-testid="gallery-hero-description">
              Take a virtual tour of our state-of-the-art dental office, designed for your comfort and equipped with the latest technology. See why patients love visiting Villanova Dental Offices.
            </p>
            <Link href="/contact" data-testid="gallery-hero-cta">
              <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                Schedule Your Visit
              </Button>
            </Link>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-dental-blue hover:bg-dental-dark" : ""}
                  data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => (
                <Dialog key={index}>
                  <DialogTrigger asChild>
                    <div 
                      className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      data-testid={`gallery-image-${index}`}
                      onClick={() => setSelectedImage(image.src)}
                    >
                      <div className="relative">
                        <img 
                          src={image.src} 
                          alt={image.alt} 
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                          <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                          <span className="text-white text-sm font-medium" data-testid={`gallery-category-${index}`}>
                            {image.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl w-full" data-testid={`gallery-modal-${index}`}>
                    <div className="relative">
                      <img 
                        src={image.src} 
                        alt={image.alt} 
                        className="w-full h-auto rounded-lg"
                      />
                      <div className="mt-4">
                        <h3 className="text-lg font-semibold text-dental-dark">{image.category}</h3>
                        <p className="text-gray-600">{image.alt}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-dental-dark mb-4" data-testid="gallery-features-title">
                Why Choose Our Facility?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="gallery-features-description">
                Our modern dental office combines comfort, technology, and cleanliness to provide the best possible experience for our patients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center" data-testid="facility-feature-0">
                <div className="w-16 h-16 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🏢</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-dental-dark">Modern Design</h3>
                <p className="text-gray-600">Contemporary architecture with calming colors and natural lighting</p>
              </div>

              <div className="text-center" data-testid="facility-feature-1">
                <div className="w-16 h-16 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔬</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-dental-dark">Latest Technology</h3>
                <p className="text-gray-600">Digital X-rays, intraoral cameras, and advanced diagnostic equipment</p>
              </div>

              <div className="text-center" data-testid="facility-feature-2">
                <div className="w-16 h-16 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🧽</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-dental-dark">Sterile Environment</h3>
                <p className="text-gray-600">Hospital-grade sterilization and infection control protocols</p>
              </div>

              <div className="text-center" data-testid="facility-feature-3">
                <div className="w-16 h-16 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">☕</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-dental-dark">Comfort Amenities</h3>
                <p className="text-gray-600">Comfortable seating, complimentary beverages, and entertainment</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-dental-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6" data-testid="gallery-cta-title">
              Ready to Experience Our Modern Facility?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto" data-testid="gallery-cta-description">
              Schedule your appointment today and see firsthand why patients love visiting our state-of-the-art dental office in Villanova.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="gallery-cta-schedule">
                <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                  Schedule Your Visit
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-dental-blue px-8 py-4 text-lg font-semibold"
                data-testid="gallery-cta-call"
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
