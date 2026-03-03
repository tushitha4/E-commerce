import { Link } from "react-router-dom";
import { Star, Truck, Shield, RotateCcw, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { products, categories, testimonials } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroBanner from "@/assets/hero-banner.jpg";
import { useState, useEffect } from "react";

const heroSlides = [
  { title: "New Season Arrivals", subtitle: "Discover the latest curated collection of premium fashion essentials", cta: "Shop Now", link: "/products" },
  { title: "Timeless Accessories", subtitle: "Elevate your style with our handpicked watches, bags & more", cta: "Explore", link: "/categories" },
  { title: "Up to 30% Off", subtitle: "Selected items from our finest collections at special prices", cta: "View Sale", link: "/products" },
];

const marqueeItems = ["FREE SHIPPING OVER $100", "✦", "NEW ARRIVALS WEEKLY", "✦", "30-DAY RETURNS", "✦", "PREMIUM QUALITY", "✦"];

const Index = () => {
  const [slide, setSlide] = useState(0);
  const latestProducts = products.slice(0, 8);

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* Marquee Banner */}
      <div className="bg-primary text-primary-foreground py-2 overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-6 text-xs font-medium tracking-widest">{item}</span>
          ))}
        </div>
      </div>

      {/* Hero Slider */}
      <section className="relative h-[75vh] min-h-[550px] overflow-hidden">
        <img src={heroBanner} alt="Hero banner" className="absolute inset-0 w-full h-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        <div className="relative h-full container-shop flex items-center">
          <div key={slide} className="max-w-lg">
            <div className="overflow-hidden mb-2">
              <span className="inline-flex items-center gap-1.5 text-accent text-sm font-medium animate-slide-down">
                <Sparkles className="h-4 w-4 float-badge" /> New Collection
              </span>
            </div>
            <div className="text-reveal">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-4 animate-slide-up">
                {heroSlides[slide].title}
              </h1>
            </div>
            <p className="text-background/80 text-lg mb-8 animate-slide-up delay-200">{heroSlides[slide].subtitle}</p>
            <Link
              to={heroSlides[slide].link}
              className="inline-block bg-accent text-accent-foreground px-8 py-3.5 rounded-md font-medium text-sm tracking-wide btn-shimmer hover-scale animate-slide-up delay-300"
            >
              {heroSlides[slide].cta}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} className={`h-1 rounded-full transition-all duration-500 ${i === slide ? "bg-accent w-8" : "bg-background/40 w-4"}`} />
          ))}
        </div>
        <button onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/10 backdrop-blur-sm hover:bg-background/30 text-background p-3 rounded-full transition-all duration-300 hover-scale">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={() => setSlide((s) => (s + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/10 backdrop-blur-sm hover:bg-background/30 text-background p-3 rounded-full transition-all duration-300 hover-scale">
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      {/* Shop by Category */}
      <section className="container-shop py-20">
        <div className="text-center mb-14">
          <h2 className="font-heading text-3xl font-bold animate-slide-up">Shop by Category</h2>
          <p className="text-muted-foreground mt-2 animate-slide-up delay-100">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 stagger-children">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/categories`} className="group text-center hover-lift">
              <div className="aspect-square rounded-full overflow-hidden mb-4 mx-auto w-32 h-32 bg-secondary ring-2 ring-transparent group-hover:ring-accent transition-all duration-500 img-reveal">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <h3 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors story-link">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section className="bg-secondary/40 py-20">
        <div className="container-shop">
          <div className="flex items-center justify-between mb-14">
            <div>
              <h2 className="font-heading text-3xl font-bold">Latest Products</h2>
              <p className="text-muted-foreground mt-1">Freshly curated for you</p>
            </div>
            <Link to="/products" className="text-sm font-medium text-accent hover-scale story-link">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 stagger-children">
            {latestProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-shop py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center stagger-children">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
            { icon: Shield, title: "Secure Payment", desc: "100% protected transactions" },
            { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-3 hover-lift p-6 rounded-xl">
              <div className="p-4 rounded-full bg-secondary pulse-ring">
                <Icon className="h-6 w-6 text-accent icon-spin-hover" />
              </div>
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary text-primary-foreground py-20 overflow-hidden">
        <div className="container-shop">
          <h2 className="font-heading text-3xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-center text-primary-foreground/60 mb-12">Real stories from real people</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 card-interactive animate-border-dance border border-primary-foreground/10">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-primary-foreground/80 mb-4 italic">"{t.text}"</p>
                <p className="text-sm font-semibold">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container-shop py-20">
        <div className="relative bg-gradient-to-br from-accent/10 via-secondary to-accent/5 rounded-2xl p-12 md:p-16 text-center overflow-hidden hover-glow transition-all duration-500">
          <div className="absolute top-4 right-8 float-badge opacity-20">
            <Sparkles className="h-16 w-16 text-accent" />
          </div>
          <div className="absolute bottom-6 left-10 float-badge opacity-10" style={{ animationDelay: '1.5s' }}>
            <Sparkles className="h-12 w-12 text-accent" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-gradient">Join the LUXE Family</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Get exclusive access to new arrivals, sales, and style inspiration delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
            />
            <button className="bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium text-sm btn-shimmer hover-scale">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
