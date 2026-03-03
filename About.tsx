import { Star, Truck, Shield, RotateCcw } from "lucide-react";
import { testimonials } from "@/data/products";
import aboutImage from "@/assets/about-image.jpg";

const About = () => {
  return (
    <main>
      {/* Hero */}
      <section className="container-shop py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-heading text-4xl font-bold mb-6">Our Story</h1>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2020, LUXE was born from a passion for quality craftsmanship and timeless design. We believe that the best products are those made with care, from materials sourced responsibly.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Each piece in our collection is hand-selected by our team of curators who travel the world to find the finest artisans and manufacturers. We're committed to bringing you products that aren't just beautiful, but built to last.
            </p>
          </div>
          <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
            <img src={aboutImage} alt="About LUXE" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/50 py-16">
        <div className="container-shop grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: Truck, title: "Free Shipping", desc: "Complimentary shipping on all orders over $100" },
            { icon: Shield, title: "Quality Guarantee", desc: "Every product is inspected and approved by our team" },
            { icon: RotateCcw, title: "Easy Returns", desc: "Not satisfied? Return within 30 days for a full refund" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-full bg-background">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-shop py-16">
        <h2 className="font-heading text-3xl font-bold text-center mb-12">Customer Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4">"{t.text}"</p>
              <p className="text-sm font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default About;
