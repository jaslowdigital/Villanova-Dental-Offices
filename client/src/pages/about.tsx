import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Award, Users, Clock, MapPin } from "lucide-react";

export default function About() {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      title: "General Dentist & Practice Owner",
      education: "DDS from University of Pennsylvania",
      specialties: ["Preventive Dentistry", "Restorative Dentistry", "Cosmetic Procedures"],
      experience: "12+ years of experience",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      bio: "Dr. Johnson is passionate about providing comprehensive dental care in a comfortable environment. She believes in patient education and preventive care to maintain optimal oral health."
    },
    {
      name: "Dr. Michael Chen",
      title: "Oral Surgeon",
      education: "DMD from Temple University, Residency at Jefferson Hospital",
      specialties: ["Oral Surgery", "Dental Implants", "Wisdom Teeth Removal"],
      experience: "15+ years of experience",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      bio: "Dr. Chen specializes in oral and maxillofacial surgery, bringing advanced surgical techniques to ensure the best outcomes for complex dental procedures."
    },
    {
      name: "Lisa Rodriguez, RDH",
      title: "Registered Dental Hygienist",
      education: "Associates in Dental Hygiene from Montgomery County Community College",
      specialties: ["Preventive Care", "Periodontal Therapy", "Patient Education"],
      experience: "10+ years of experience",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face",
      bio: "Lisa is dedicated to helping patients maintain healthy smiles through preventive care and education. She creates a welcoming environment for patients of all ages."
    }
  ];

  const stats = [
    { icon: Clock, number: "15+", label: "Years Serving Main Line" },
    { icon: Users, number: "5,000+", label: "Happy Patients" },
    { icon: Award, number: "50+", label: "5-Star Reviews" },
    { icon: MapPin, number: "1", label: "Convenient Location" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-dental-blue to-dental-dark text-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="about-hero-title">
                  Meet Our Expert <span className="text-dental-green">Dental & Tooth Care Team</span>
                </h1>
                <p className="text-xl text-blue-100 leading-relaxed mb-8" data-testid="about-hero-description">
                  At Villanova Dental Offices, our experienced team of dental professionals is committed to providing exceptional dental and tooth care to every patient. Located conveniently near Villanova University, we've been serving the Main Line community with compassionate, comprehensive dental and tooth care services.
                </p>
                <Link href="/contact" data-testid="about-hero-cta">
                  <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                    Schedule Your Visit
                  </Button>
                </Link>
              </div>
              <div className="lg:text-right">
                <img 
                  src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop" 
                  alt="Professional dental team in modern office" 
                  className="rounded-2xl shadow-lg w-full max-w-md mx-auto lg:mx-0"
                  data-testid="about-hero-image"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center" data-testid={`stat-${index}`}>
                  <div className="w-16 h-16 bg-dental-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="text-white w-8 h-8" />
                  </div>
                  <div className="text-3xl font-bold text-dental-dark mb-2" data-testid={`stat-number-${index}`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600" data-testid={`stat-label-${index}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-dental-dark mb-4" data-testid="team-title">
                Our Dental Professionals
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="team-description">
                Meet the experienced professionals who make up our dental team. Each member brings unique skills and expertise to provide you with comprehensive, compassionate care.
              </p>
            </div>

            <div className="space-y-12">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden" data-testid={`team-member-${index}`}>
                  <div className={`grid lg:grid-cols-5 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    <div className={`lg:col-span-2 ${index % 2 === 1 ? 'lg:col-start-4' : ''}`}>
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-80 lg:h-full object-cover"
                        data-testid={`team-image-${index}`}
                      />
                    </div>
                    <CardContent className={`lg:col-span-3 p-8 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                      <h3 className="text-2xl font-bold text-dental-dark mb-2" data-testid={`team-name-${index}`}>
                        {member.name}
                      </h3>
                      <p className="text-dental-blue font-medium mb-4" data-testid={`team-title-${index}`}>
                        {member.title}
                      </p>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-dental-dark mb-2">Education:</h4>
                          <p className="text-gray-600" data-testid={`team-education-${index}`}>
                            {member.education}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-dental-dark mb-2">Specialties:</h4>
                          <div className="flex flex-wrap gap-2">
                            {member.specialties.map((specialty, specialtyIndex) => (
                              <span 
                                key={specialtyIndex} 
                                className="bg-dental-blue text-white px-3 py-1 rounded-full text-sm"
                                data-testid={`team-specialty-${index}-${specialtyIndex}`}
                              >
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-dental-dark mb-2">Experience:</h4>
                          <p className="text-gray-600" data-testid={`team-experience-${index}`}>
                            {member.experience}
                          </p>
                        </div>
                        
                        <p className="text-gray-600 leading-relaxed" data-testid={`team-bio-${index}`}>
                          {member.bio}
                        </p>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Practice Philosophy Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-dental-dark mb-6" data-testid="philosophy-title">
                  Our Practice Philosophy
                </h2>
                <p className="text-lg text-gray-600 mb-6" data-testid="philosophy-description">
                  At Villanova Dental Offices, we believe that exceptional dental care starts with building trust and understanding with our patients. Our philosophy centers around three core principles:
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-dental-dark mb-2" data-testid="philosophy-1-title">
                        Patient-Centered Care
                      </h4>
                      <p className="text-gray-600" data-testid="philosophy-1-description">
                        We listen to your concerns, respect your time, and tailor treatments to your individual needs and comfort level.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-dental-dark mb-2" data-testid="philosophy-2-title">
                        Prevention First
                      </h4>
                      <p className="text-gray-600" data-testid="philosophy-2-description">
                        We emphasize preventive care and education to help you maintain optimal oral health and avoid costly procedures.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-dental-dark mb-2" data-testid="philosophy-3-title">
                        Advanced Technology
                      </h4>
                      <p className="text-gray-600" data-testid="philosophy-3-description">
                        We invest in the latest dental technology to provide more accurate diagnoses, comfortable treatments, and better outcomes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:text-right">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop" 
                  alt="Modern dental treatment room with advanced equipment" 
                  className="rounded-2xl shadow-lg w-full max-w-md mx-auto lg:mx-0"
                  data-testid="philosophy-image"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-dental-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6" data-testid="about-cta-title">
              Experience the Difference
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto" data-testid="about-cta-description">
              Join thousands of satisfied patients who trust Villanova Dental Offices for their oral health needs. Schedule your consultation today and experience our commitment to excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="about-cta-schedule">
                <Button className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold">
                  Schedule Consultation
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-dental-blue px-8 py-4 text-lg font-semibold"
                data-testid="about-cta-call"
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
