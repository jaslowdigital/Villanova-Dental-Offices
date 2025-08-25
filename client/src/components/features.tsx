import { UserCheck, Settings, Heart } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: UserCheck,
      title: "Expert Dentists",
      description: "Board-certified professionals with years of experience in comprehensive dental care.",
    },
    {
      icon: Settings,
      title: "Modern Technology",
      description: "State-of-the-art equipment and the latest dental technologies for precise treatment.",
    },
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Gentle, patient-centered approach ensuring comfort throughout your dental experience.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6" data-testid={`feature-${index}`}>
              <div className="w-16 h-16 bg-dental-green rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-dental-dark" data-testid={`feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className="text-gray-600" data-testid={`feature-description-${index}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
