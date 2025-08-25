import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Villanova, PA",
      rating: 5,
      text: "Dr. Johnson and her team are absolutely wonderful. They made me feel comfortable during my root canal procedure, and the results exceeded my expectations. Highly recommend!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "James Wilson", 
      location: "Bryn Mawr, PA",
      rating: 5,
      text: "The office is beautiful and modern, and the staff is incredibly professional. My kids actually look forward to their dental visits now! Thank you for making dental care enjoyable.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Maria Rodriguez",
      location: "Wayne, PA", 
      rating: 5,
      text: "I've been a patient here for 5 years and wouldn't go anywhere else. The technology is cutting-edge, and Dr. Chen is an excellent surgeon. My dental implants look and feel perfect.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dental-dark mb-4" data-testid="testimonials-title">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="testimonials-description">
            Don't just take our word for it - hear from our satisfied patients about their experience at Villanova Dental Offices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 shadow-sm" data-testid={`testimonial-${index}`}>
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <blockquote className="text-gray-600 mb-6" data-testid={`testimonial-text-${index}`}>
                "{testimonial.text}"
              </blockquote>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <div className="font-semibold text-dental-dark" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-gray-500 text-sm" data-testid={`testimonial-location-${index}`}>
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
