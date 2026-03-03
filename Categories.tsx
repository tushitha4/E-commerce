import { Link } from "react-router-dom";
import { categories } from "@/data/products";
import { ArrowRight } from "lucide-react";

const Categories = () => {
  return (
    <main className="container-shop py-10">
      <div className="mb-10 animate-slide-up">
        <h1 className="font-heading text-3xl md:text-4xl font-bold">Categories</h1>
        <p className="text-muted-foreground mt-2">Browse our curated collections</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/products?category=${cat.slug}`} className="group hover-lift rounded-2xl overflow-hidden bg-card border border-transparent hover:border-accent/20 transition-all duration-500">
            <div className="aspect-[3/2] overflow-hidden bg-secondary img-reveal">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <h2 className="font-heading text-xl font-semibold group-hover:text-accent transition-colors">{cat.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{cat.description}</p>
              </div>
              <div className="p-2 rounded-full bg-secondary group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Categories;
