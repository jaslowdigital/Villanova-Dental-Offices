import { Link } from "wouter";
import { blogPosts } from "@/data/blog-posts";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Blog() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <section className="bg-gradient-to-r from-dental-blue to-dental-dark-blue text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white mb-4 hover:bg-white/30">
              <BookOpen className="w-4 h-4 mr-2" />
              Dental Health Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="blog-title">
              Villanova Dental Offices Blog
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Expert insights, tips, and guides for dental care on the Main Line. 
              Stay informed about oral health, local dental services, and the latest in dentistry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sortedPosts.map((post, index) => (
              <Card 
                key={post.slug} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-0 shadow-md"
                data-testid={`blog-card-${post.slug}`}
              >
                <CardHeader className="p-0">
                  <div className="relative h-48 bg-gradient-to-br from-dental-blue/20 to-dental-green/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-4">
                        <BookOpen className="w-12 h-12 text-dental-blue/40 mx-auto mb-2" />
                        <span className="text-xs text-gray-500 italic">
                          Hero Image: {post.heroImagePrompt.substring(0, 60)}...
                        </span>
                      </div>
                    </div>
                    {index < 3 && (
                      <Badge className="absolute top-3 left-3 bg-dental-blue text-white">
                        Latest
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.publishDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-dental-blue transition-colors">
                    <Link 
                      href={`/blog/${post.slug}`}
                      data-testid={`blog-link-${post.slug}`}
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-dental-blue font-medium text-sm hover:text-dental-dark-blue transition-colors group/link"
                    data-testid={`blog-read-more-${post.slug}`}
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dental-blue text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Looking for Quality Dental Care in Villanova?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Villanova Dental Offices provides comprehensive dental services for patients of all ages 
            on the Main Line. From preventive care to cosmetic dentistry, we're here for your smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-dental-blue font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              data-testid="blog-cta-contact"
            >
              Schedule an Appointment
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              data-testid="blog-cta-services"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
