import { useState, useMemo } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal } from "lucide-react";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    });
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [selectedCategory, priceRange, sortBy]);

  return (
    <main className="container-shop py-10">
      <div className="mb-10 animate-slide-up">
        <h1 className="font-heading text-3xl md:text-4xl font-bold">All Products</h1>
        <p className="text-muted-foreground mt-2">Discover our curated collection</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Mobile filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center gap-2 bg-secondary px-4 py-2.5 rounded-lg text-sm font-medium hover-scale"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>

        {/* Sidebar Filters */}
        <aside className={`lg:w-60 shrink-0 space-y-8 animate-slide-in-left ${showFilters ? "block" : "hidden lg:block"}`}>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-3">Category</h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`text-left text-sm py-2 px-3 rounded-lg transition-all duration-300 ${
                  selectedCategory === "all" ? "text-accent bg-accent/10 font-medium" : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`text-left text-sm py-2 px-3 rounded-lg capitalize transition-all duration-300 ${
                    selectedCategory === c.slug ? "text-accent bg-accent/10 font-medium" : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-3">Price Range</h3>
            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={500}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-accent"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="bg-secondary px-2 py-1 rounded">${priceRange[0]}</span>
                <span className="bg-secondary px-2 py-1 rounded">${priceRange[1]}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-3">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-secondary text-foreground border border-border rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-ring focus:outline-none transition-all duration-300"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-6 animate-fade-in">{filtered.length} products found</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 stagger-children">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
              <button onClick={() => { setSelectedCategory("all"); setPriceRange([0, 500]); }} className="mt-4 text-accent text-sm font-medium hover-scale story-link">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Products;
