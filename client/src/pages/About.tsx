import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Award, Target, Users, TrendingUp, Shield, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="container">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <Badge className="mb-4" variant="outline">
            Since 2000
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            24 Years of Excellence in
            <span className="block text-primary mt-2">Luxury Hardware Manufacturing</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            From general hardware supplier to strategic partner for luxury brands worldwide. 
            Our journey is defined by precision, reliability, and unwavering commitment to quality.
          </p>
        </div>

        {/* Timeline Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Journey</h2>
          <div className="space-y-8">
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">2000</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Foundation</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Nikka Industrial established as a general hardware accessories manufacturer. 
                      Started with basic buckles and fasteners for local market.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">2016</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Strategic Pivot</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Under Allen Yi's leadership, company pivoted to focus exclusively on luxury market. 
                      Invested heavily in precision manufacturing equipment and quality control systems. 
                      Achieved ±0.01mm precision standard.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">2020</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Global Expansion</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Established partnerships with major distributors in Europe (Italy, Spain) and North America. 
                      Expanded product line to 12 major categories with 68 subcategories. 
                      Introduced premium stainless steel options.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">2024</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Today</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Trusted partner for luxury hardware distributors serving brands like IAS and ABC Morini. 
                      80% repeat customer rate, 98% on-time delivery. Serving 30+ countries with multilingual support.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Leadership</h2>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Allen Yi</h3>
                <p className="text-primary font-medium">Founder & CEO</p>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Allen Yi founded Nikka Industrial in 2000 with a vision to bring precision engineering 
                to the hardware accessories industry. In 2016, recognizing the untapped potential in 
                the luxury market, he led the company's strategic transformation from a general supplier 
                to a specialized partner for high-end distributors.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Under his leadership, Nikka Industrial has become known for its unwavering commitment 
                to quality, reliability, and customer partnership. Allen's philosophy: "We don't just 
                sell hardware—we enable our partners' success through consistent quality and dependable service."
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Precision Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ±0.01mm precision isn't just a spec—it's our promise. Every piece meets luxury-grade standards.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Reliability First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  98% on-time delivery rate. Your supply chain depends on us, and we never let you down.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Partnership Mindset</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We grow when you grow. Flexible terms, customization support, and dedicated service.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Continuous Innovation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Investing in new materials, processes, and technologies to stay ahead of market demands.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Customer Focus</h3>
                <p className="text-muted-foreground leading-relaxed">
                  80% repeat customer rate proves our commitment to understanding and meeting your needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Global Perspective</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Serving 30+ countries with multilingual support and understanding of regional requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card">
            <CardContent className="p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Partner With Us?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Join distributors worldwide who trust Nikka Industrial for their luxury hardware needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/contact">
                    <a>Get in Touch</a>
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/products">
                    <a>View Products</a>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
