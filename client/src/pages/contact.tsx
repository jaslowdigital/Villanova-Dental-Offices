import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { insertContactSubmissionSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import type { InsertContactSubmission } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const submitContactForm = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours to schedule your appointment.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error Sending Message",
        description: "Please try again or call us directly at (610) 555-0123.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    submitContactForm.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-dental-blue to-dental-dark text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="contact-hero-title">
              Schedule Your <span className="text-dental-green">Appointment Today</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8" data-testid="contact-hero-description">
              Ready to experience exceptional dental care? Contact us today to schedule your consultation or routine appointment. We're conveniently located in Villanova, PA, serving the entire Main Line area.
            </p>
            <Button 
              className="bg-dental-green hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold"
              data-testid="contact-hero-phone"
            >
              Call Now: (610) 555-0123
            </Button>
          </div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-dental-dark mb-6" data-testid="contact-form-title">
                  Send Us a Message
                </h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" {...field} data-testid="input-firstName" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" {...field} data-testid="input-lastName" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Enter your email address" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="Enter your phone number" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Interested In</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="general" data-testid="option-general">General Dentistry</SelectItem>
                              <SelectItem value="cosmetic" data-testid="option-cosmetic">Cosmetic Dentistry</SelectItem>
                              <SelectItem value="implants" data-testid="option-implants">Dental Implants</SelectItem>
                              <SelectItem value="orthodontics" data-testid="option-orthodontics">Orthodontics</SelectItem>
                              <SelectItem value="surgery" data-testid="option-surgery">Oral Surgery</SelectItem>
                              <SelectItem value="pediatric" data-testid="option-pediatric">Pediatric Dentistry</SelectItem>
                              <SelectItem value="emergency" data-testid="option-emergency">Emergency Care</SelectItem>
                              <SelectItem value="consultation" data-testid="option-consultation">General Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your dental needs or questions..."
                              className="min-h-[120px]"
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      disabled={submitContactForm.isPending}
                      className="w-full bg-dental-blue hover:bg-dental-dark text-white py-4 text-lg font-semibold"
                      data-testid="button-submit-form"
                    >
                      {submitContactForm.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-dental-dark mb-6" data-testid="contact-info-title">
                  Contact Information
                </h2>
                <div className="space-y-8">
                  <Card data-testid="contact-phone-card">
                    <CardContent className="flex items-start p-6">
                      <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1">
                        <Phone className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-dental-dark mb-2">Phone</CardTitle>
                        <p className="text-lg text-gray-600 font-semibold">(610) 555-0123</p>
                        <p className="text-sm text-gray-500">Call us for appointments and emergencies</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="contact-email-card">
                    <CardContent className="flex items-start p-6">
                      <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1">
                        <Mail className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-dental-dark mb-2">Email</CardTitle>
                        <p className="text-lg text-gray-600 font-semibold">info@villanovadentaloffices.com</p>
                        <p className="text-sm text-gray-500">Send us your questions anytime</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="contact-address-card">
                    <CardContent className="flex items-start p-6">
                      <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1">
                        <MapPin className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-dental-dark mb-2">Address</CardTitle>
                        <p className="text-lg text-gray-600 font-semibold">
                          123 Lancaster Avenue<br />
                          Villanova, PA 19085
                        </p>
                        <p className="text-sm text-gray-500">Near Villanova University</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card data-testid="contact-hours-card">
                    <CardContent className="flex items-start p-6">
                      <div className="w-12 h-12 bg-dental-green rounded-full flex items-center justify-center mr-4 mt-1">
                        <Clock className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-dental-dark mb-2">Office Hours</CardTitle>
                        <div className="text-gray-600 space-y-1">
                          <p>Monday - Thursday: 8:00 AM - 6:00 PM</p>
                          <p>Friday: 8:00 AM - 4:00 PM</p>
                          <p>Saturday: 9:00 AM - 2:00 PM</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Emergency Contact */}
                <Card className="mt-8 border-red-200 bg-red-50" data-testid="contact-emergency-card">
                  <CardHeader>
                    <CardTitle className="text-red-800 flex items-center">
                      <AlertTriangle className="mr-2 w-5 h-5" />
                      Dental Emergency?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-red-700 text-sm mb-3">
                      For after-hours dental emergencies, call our emergency line:
                    </p>
                    <p className="font-bold text-red-800 text-lg">(610) 555-9999</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-dental-dark mb-4" data-testid="map-title">
                Find Us in Villanova
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="map-description">
                We're conveniently located on Lancaster Avenue in the heart of Villanova, 
                just minutes from Villanova University and easily accessible from throughout the Main Line.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center text-gray-500" data-testid="map-placeholder">
                <div className="text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Interactive Map</p>
                  <p>123 Lancaster Avenue, Villanova, PA 19085</p>
                  <p className="text-sm mt-2">Google Maps Integration</p>
                </div>
              </div>
            </div>

            {/* Location Features */}
            <div className="grid md:grid-cols-4 gap-6 mt-12">
              <div className="text-center bg-white p-6 rounded-xl shadow-sm" data-testid="location-feature-0">
                <div className="w-12 h-12 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🎓</span>
                </div>
                <h3 className="font-semibold text-dental-dark mb-2">Near University</h3>
                <p className="text-gray-600 text-sm">0.5 miles from Villanova University campus</p>
              </div>

              <div className="text-center bg-white p-6 rounded-xl shadow-sm" data-testid="location-feature-1">
                <div className="w-12 h-12 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🚆</span>
                </div>
                <h3 className="font-semibold text-dental-dark mb-2">Public Transit</h3>
                <p className="text-gray-600 text-sm">Walking distance to SEPTA station</p>
              </div>

              <div className="text-center bg-white p-6 rounded-xl shadow-sm" data-testid="location-feature-2">
                <div className="w-12 h-12 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🚗</span>
                </div>
                <h3 className="font-semibold text-dental-dark mb-2">Free Parking</h3>
                <p className="text-gray-600 text-sm">On-site parking available for patients</p>
              </div>

              <div className="text-center bg-white p-6 rounded-xl shadow-sm" data-testid="location-feature-3">
                <div className="w-12 h-12 bg-dental-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white">🏢</span>
                </div>
                <h3 className="font-semibold text-dental-dark mb-2">Main Line Access</h3>
                <p className="text-gray-600 text-sm">Easy access from Bryn Mawr, Wayne, and Radnor</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
