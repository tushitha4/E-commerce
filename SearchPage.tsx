import { useState, useMemo } from "react";
import { Search as SearchIcon, Sparkles } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const SearchPage = () => {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="container-shop py-10">
      <div className="mb-10 animate-slide-up">
        <h1 className="font-heading text-3xl md:text-4xl font-bold">Search Products</h1>
        <p className="text-muted-foreground mt-2">Find your perfect piece</p>
      </div>
      <div className="relative max-w-xl mb-10 animate-slide-up delay-100">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search for products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-card border border-border rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-300 hover:border-accent/50"
          autoFocus
        />
      </div>

      {query.trim() && (
        <p className="text-sm text-muted-foreground mb-6 animate-fade-in">{results.length} result{results.length !== 1 ? "s" : ""} for "{query}"</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 stagger-children">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {query.trim() && results.length === 0 && (
        <div className="text-center py-20 animate-fade-in">
          <p className="text-muted-foreground text-lg">No products found for "{query}"</p>
          <p className="text-sm text-muted-foreground mt-2">Try a different search term</p>
        </div>
      )}

      {!query.trim() && (
        <div className="text-center py-20 animate-fade-in">
          <Sparkles className="h-12 w-12 text-accent/30 mx-auto mb-4 float-badge" />
          <p className="text-muted-foreground text-lg">Start typing to discover products</p>
        </div>
      )}
    </main>
  );
};

export default SearchPage;
