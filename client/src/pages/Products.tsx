import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { PRODUCT_CATEGORIES } from "@/../../shared/products";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

export default function Products() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Product Catalog
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Explore our comprehensive range of luxury hardware accessories. 
            12 major categories with 68 specialized subcategories to meet all your needs.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="space-y-6">
          {PRODUCT_CATEGORIES.map((category) => {
            const isExpanded = expandedCategory === category.id;
            
            return (
              <Card 
                key={category.id} 
                className="border-border/50 bg-card/50 hover:border-primary/30 transition-all duration-300"
              >
                <CardHeader 
                  className="cursor-pointer"
                  onClick={() => toggleCategory(category.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-2xl">{category.name}</CardTitle>
                        <Badge variant="secondary" className="text-sm">
                          {category.subcategories.length} types
                        </Badge>
                      </div>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="ml-4 shrink-0"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>

                {isExpanded && (
                  <CardContent className="pt-0">
                    <div className="border-t border-border/50 pt-6">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                        Available Subcategories
                      </h4>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {category.subcategories.map((subcategory) => (
                          <div
                            key={subcategory.id}
                            className="flex items-center gap-2 p-3 rounded-lg bg-background/50 border border-border/30 hover:border-primary/50 transition-colors"
                          >
                            <div className="h-2 w-2 rounded-full bg-primary shrink-0"></div>
                            <span className="text-sm">{subcategory.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Material Highlight Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Badge className="mb-4" variant="outline">
                  Premium Materials
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Stainless Steel Excellence
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  All products available in premium 304/316 stainless steel. 
                  Superior corrosion resistance, exceptional durability, and luxury-grade finish 
                  that meets the highest standards of the fashion industry.
                </p>
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">304/316</div>
                    <div className="text-sm text-muted-foreground">Steel Grades</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">±0.01mm</div>
                    <div className="text-sm text-muted-foreground">Precision</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">ISO</div>
                    <div className="text-sm text-muted-foreground">Certified</div>
                  </div>
                </div>
                <Button asChild size="lg">
                  <Link href="/contact">
                    <a className="flex items-center gap-2">
                      Request Product Samples
                      <ArrowRight className="h-5 w-5" />
                    </a>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Need Help Selecting Products?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team can help you choose the right hardware for your specific application. 
            Contact us for personalized recommendations and bulk pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                <a>Contact Sales Team</a>
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">
                <a>Learn About Our Process</a>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
