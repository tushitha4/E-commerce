import { useParams, Link } from "react-router-dom";
import { Star, ShoppingBag, ChevronRight, Heart, Share2, Check } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";
import { useState } from "react";

const ProductView = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!product) return <div className="container-shop py-20 text-center animate-fade-in"><p className="text-muted-foreground">Product not found.</p></div>;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    toast.success(`${product.name} added to cart!`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="container-shop py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 animate-fade-in">
        <Link to="/" className="hover:text-accent transition-colors story-link">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/products" className="hover:text-accent transition-colors story-link">Products</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary img-reveal animate-scale-in">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center animate-slide-in-right">
          <p className="text-sm text-accent font-medium capitalize mb-2 tracking-wide">{product.category}</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-gradient">${product.price}</span>
            {product.originalPrice && <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>}
            {product.originalPrice && (
              <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-1 rounded-full">
                Save ${product.originalPrice - product.price}
              </span>
            )}
          </div>
          <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

          {/* Features */}
          <div className="mb-8">
            <h3 className="font-heading text-lg font-semibold mb-3">Features</h3>
            <ul className="space-y-2.5 stagger-children">
              {product.features.map((f) => (
                <li key={f} className="text-sm text-muted-foreground flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-accent" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg font-medium text-sm tracking-wide transition-all duration-300 btn-shimmer ${
                added ? "bg-green-600 text-accent-foreground" : "bg-accent text-accent-foreground hover:opacity-90"
              } disabled:opacity-50`}
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              {added ? "Added!" : product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <button className="p-3.5 rounded-lg border border-border hover:border-accent hover:text-accent transition-all duration-300 hover-scale">
              <Heart className="h-4 w-4" />
            </button>
            <button className="p-3.5 rounded-lg border border-border hover:border-accent hover:text-accent transition-all duration-300 hover-scale">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 stagger-children">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductView;
