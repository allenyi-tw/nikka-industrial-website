import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card/30 mt-20">
      <div className="container py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold font-serif mb-4">
              <span className="text-foreground">Nikka</span>
              <span className="text-primary ml-1">Industrial</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium luxury hardware accessories for handbags and leather goods. 
              Trusted by distributors worldwide since 2000.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/products">
                  <a className="hover:text-primary transition-colors">Buckles</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="hover:text-primary transition-colors">Locks & Clasps</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="hover:text-primary transition-colors">Chains</a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="hover:text-primary transition-colors">View All Categories</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about">
                  <a className="hover:text-primary transition-colors">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="hover:text-primary transition-colors">Contact</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>sales@nikkaindustrial.com</li>
              <li>+86 XXX XXXX XXXX</li>
              <li>Guangdong Province, China</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {currentYear} Nikka Industrial. All rights reserved.
            </p>
            <div className="flex gap-6">
              <span>ISO Certified</span>
              <span>±0.01mm Precision</span>
              <span>24+ Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
