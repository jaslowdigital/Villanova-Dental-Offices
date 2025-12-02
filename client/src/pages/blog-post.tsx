import { useParams, Link, Redirect } from "wouter";
import { getBlogPostBySlug, getRecentPosts, BlogSection } from "@/data/blog-posts";
import { Calendar, User, ArrowLeft, ArrowRight, Phone, MapPin, Clock, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from "react-helmet";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPostBySlug(slug || "");
  const recentPosts = getRecentPosts(5).filter(p => p.slug !== slug);

  if (!post) {
    return <Redirect to="/blog" />;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const renderSection = (section: BlogSection, index: number) => {
    const headingClass = "text-gray-900 mb-4";
    
    return (
      <div key={index} className="mb-8">
        {section.h2 && (
          <h2 className={`text-2xl md:text-3xl font-bold ${headingClass}`}>
            {section.h2}
          </h2>
        )}
        {section.h3 && (
          <h3 className={`text-xl md:text-2xl font-bold ${headingClass}`}>
            {section.h3}
          </h3>
        )}
        {section.h4 && (
          <h4 className={`text-lg md:text-xl font-bold ${headingClass}`}>
            {section.h4}
          </h4>
        )}
        {section.h5 && (
          <h5 className={`text-base md:text-lg font-bold ${headingClass}`}>
            {section.h5}
          </h5>
        )}
        {section.h6 && (
          <h6 className={`text-base font-bold ${headingClass}`}>
            {section.h6}
          </h6>
        )}
        {section.paragraphs.map((paragraph, pIndex) => (
          <p key={pIndex} className="text-gray-700 leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>{post.seoTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <meta property="og:title" content={post.seoTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://villanovadentaloffices.com/blog/${post.slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.seoTitle} />
        <meta name="twitter:description" content={post.metaDescription} />
        <link rel="canonical" href={`https://villanovadentaloffices.com/blog/${post.slug}`} />
        <meta property="article:published_time" content={post.publishDate} />
        <meta property="article:author" content={post.author} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.metaDescription,
            "author": {
              "@type": "Person",
              "name": post.author
            },
            "datePublished": post.publishDate,
            "publisher": {
              "@type": "Organization",
              "name": "Villanova Dental Offices",
              "url": "https://villanovadentaloffices.com"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://villanovadentaloffices.com/blog/${post.slug}`
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <section className="bg-gradient-to-r from-dental-blue to-dental-dark-blue text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Link 
                href="/blog" 
                className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors"
                data-testid="blog-back-link"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
              <div className="flex items-center gap-4 text-sm text-blue-200 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.publishDate)}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
              </div>
              <h1 
                className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                data-testid="blog-post-title"
              >
                {post.content.h1}
              </h1>
            </div>
          </div>
        </section>

        <section className="relative h-64 md:h-80 bg-gradient-to-br from-dental-blue/10 to-dental-green/10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-6 max-w-2xl">
              <BookOpen className="w-16 h-16 text-dental-blue/30 mx-auto mb-4" />
              <p className="text-sm text-gray-500 italic">
                <strong>Hero Image Prompt:</strong> {post.heroImagePrompt}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                <strong>Alt Text:</strong> {post.heroImageAlt}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12">
              <article className="lg:w-2/3">
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium">
                    {post.content.intro}
                  </p>

                  {post.content.sections.map((section, index) => renderSection(section, index))}

                  <div className="bg-gray-50 border-l-4 border-dental-blue p-6 my-8 rounded-r-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Conclusion</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {post.content.conclusion}
                    </p>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Related Resources</h4>
                    <ul className="space-y-2">
                      {post.content.internalLinks.map((link, index) => (
                        <li key={index}>
                          <Link 
                            href={link.href}
                            className="text-dental-blue hover:text-dental-dark-blue font-medium inline-flex items-center"
                          >
                            <ArrowRight className="w-4 h-4 mr-2" />
                            {link.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              <aside className="lg:w-1/3">
                <div className="sticky top-24 space-y-6">
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-dental-blue" />
                        Villanova Dental Offices
                      </h3>
                      <div className="space-y-3 text-gray-600">
                        <p className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-1 text-dental-blue flex-shrink-0" />
                          <span>789 Lancaster Avenue<br />Villanova, PA 19085</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-dental-blue flex-shrink-0" />
                          <span>(610) 555-DENTAL</span>
                        </p>
                        <p className="flex items-start gap-2">
                          <Clock className="w-4 h-4 mt-1 text-dental-blue flex-shrink-0" />
                          <span>Mon-Fri: 8am-6pm<br />Sat: 9am-2pm</span>
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="mt-4 w-full inline-flex items-center justify-center px-4 py-3 bg-dental-blue text-white font-semibold rounded-lg hover:bg-dental-dark-blue transition-colors"
                        data-testid="sidebar-contact-button"
                      >
                        Schedule Appointment
                      </Link>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Posts</h3>
                      <div className="space-y-4">
                        {recentPosts.slice(0, 4).map((recentPost) => (
                          <Link
                            key={recentPost.slug}
                            href={`/blog/${recentPost.slug}`}
                            className="block group"
                          >
                            <div className="flex gap-3">
                              <div className="w-16 h-16 bg-gradient-to-br from-dental-blue/20 to-dental-green/20 rounded-lg flex-shrink-0 flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-dental-blue/40" />
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-gray-900 group-hover:text-dental-blue transition-colors line-clamp-2">
                                  {recentPost.title}
                                </h4>
                                <p className="text-xs text-gray-500 mt-1">
                                  {formatDate(recentPost.publishDate)}
                                </p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-dental-green/10">
                    <CardContent className="p-6">
                      <Badge className="bg-dental-green text-white mb-3">
                        Main Line Dental Care
                      </Badge>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        Serving the Main Line Community
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        We proudly serve patients from Villanova, Bryn Mawr, Wayne, Radnor, 
                        Haverford, and all Main Line communities.
                      </p>
                      <Link
                        href="/locations"
                        className="text-dental-blue font-medium text-sm hover:text-dental-dark-blue inline-flex items-center"
                      >
                        View All Locations
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
