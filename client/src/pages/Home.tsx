import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Clock, Users, Zap, Shield, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              Premium Luxury Hardware
              <span className="block text-primary mt-2">For Your Brand</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Precision-engineered accessories for handbags and leather goods. 
              Trusted by distributors serving the world's leading luxury brands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/products">
                  <a className="flex items-center gap-2">
                    Explore Products
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                <Link href="/contact">
                  <a>Request Quote</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-card/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24+</div>
              <div className="text-sm md:text-base text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">±0.01mm</div>
              <div className="text-sm md:text-base text-muted-foreground">Precision Standard</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm md:text-base text-muted-foreground">On-Time Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">80%</div>
              <div className="text-sm md:text-base text-muted-foreground">Repeat Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why Distributors Choose Nikka
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Strategic partnership built on reliability, quality, and mutual growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Luxury-Grade Quality</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ±0.01mm precision manufacturing meets ISO standards. Every piece undergoes 
                  rigorous quality control to ensure your clients receive perfection.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Stainless Steel Expertise</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Premium 304/316 stainless steel options. Superior corrosion resistance 
                  and durability that justifies the luxury price point for your customers.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Reliable Delivery</h3>
                <p className="text-muted-foreground leading-relaxed">
                  98% on-time delivery rate. Predictable lead times and transparent 
                  communication keep your supply chain running smoothly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Strategic Partnership</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're not just suppliers—we're your growth partners. Flexible MOQs, 
                  customization support, and dedicated account management.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Proven Track Record</h3>
                <p className="text-muted-foreground leading-relaxed">
                  80% repeat customer rate. Trusted by distributors serving luxury brands 
                  across Europe, North America, and Asia-Pacific.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Global Reach</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Serving distributors in 30+ countries. Multilingual support and 
                  understanding of regional market requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Categories Preview */}
      <section className="py-20 md:py-32 bg-card/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              12 Major Categories, 68 Subcategories
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive hardware solutions for luxury handbags and leather goods
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              "Buckles",
              "Locks & Clasps",
              "Chains",
              "Rings & D-Rings",
              "Rivets & Studs",
              "Snaps & Buttons",
              "Zippers & Pullers",
              "Hooks & Clasps",
            ].map((category) => (
              <Card key={category} className="border-border/50 bg-card hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold">{category}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                <a className="flex items-center gap-2">
                  View All Products
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/10 via-card to-card border border-border/50 rounded-2xl p-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Join distributors worldwide who trust Nikka Industrial for their luxury hardware needs. 
              Let's discuss how we can support your business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/contact">
                  <a>Request a Quote</a>
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                <Link href="/about">
                  <a>Learn About Us</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
