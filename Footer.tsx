import { Link } from "react-router-dom";
import luxeLogo from "@/assets/luxe-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container-shop py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 stagger-children">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={luxeLogo} alt="LUXE" className="h-9 w-9 rounded-full" />
              <h3 className="font-heading text-2xl font-bold text-accent">LUXE</h3>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Curated fashion and accessories for the modern individual. Quality craftsmanship meets timeless design.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Shop</h4>
            <div className="flex flex-col gap-2.5">
              {["All Products", "Categories", "New Arrivals", "Sale"].map((item) => (
                <Link key={item} to="/products" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-300 story-link inline-block">{item}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Company</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/about" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-300 story-link inline-block">About Us</Link>
              <Link to="/contact" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-300 story-link inline-block">Contact</Link>
              <span className="text-sm text-primary-foreground/70">Careers</span>
              <span className="text-sm text-primary-foreground/70">Press</span>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Support</h4>
            <div className="flex flex-col gap-2.5">
              {["Shipping & Returns", "FAQ", "Size Guide", "Privacy Policy"].map((item) => (
                <span key={item} className="text-sm text-primary-foreground/70">{item}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/50">© 2026 LUXE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
