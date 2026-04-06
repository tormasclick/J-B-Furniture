import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const materials = ["Genuine Leather", "Solid Wood", "Wood & Metal"];
const colors = ["Brown", "Natural", "Natural/Black", "Walnut/Black", "Walnut"];

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sort, setSort] = useState("newest");

  const activeCategory = searchParams.get("category") || "";
  const activeMaterial = searchParams.get("material") || "";
  const activeColor = searchParams.get("color") || "";

  const filtered = useMemo(() => {
    let result = [...products];
    if (activeCategory) result = result.filter((p) => p.category === activeCategory);
    if (activeMaterial) result = result.filter((p) => p.material === activeMaterial);
    if (activeColor) result = result.filter((p) => p.color === activeColor);

    switch (sort) {
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "best-selling": result.sort((a, b) => b.reviews - a.reviews); break;
    }
    return result;
  }, [activeCategory, activeMaterial, activeColor, sort]);

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  const clearFilters = () => setSearchParams({});
  const hasFilters = activeCategory || activeMaterial || activeColor;

  return (
    <div className="container mx-auto px-4 py-8 pb-24 lg:pb-8">
      <title>Shop Furniture | J&B Furniture Kenya</title>
      <meta name="description" content="Browse affordable modern furniture in Kenya. Sofas, beds, dining sets, office furniture. Pay with Mpesa, free delivery in Nairobi." />

      <h1 className="text-2xl lg:text-3xl font-bold mb-2">Shop Furniture</h1>
      <p className="text-muted-foreground mb-6">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* Mobile filter toggle + sort */}
      <div className="flex gap-2 mb-6">
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-1" /> Filters
        </Button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-sm border border-border rounded-lg px-3 py-2 bg-card"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="best-selling">Best Selling</option>
        </select>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="w-4 h-4 mr-1" /> Clear
          </Button>
        )}
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-56 shrink-0 ${showFilters ? "fixed inset-0 z-50 bg-card p-6 overflow-auto" : ""}`}>
          {showFilters && (
            <div className="flex justify-between items-center mb-4 lg:hidden">
              <h2 className="font-bold text-lg">Filters</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-sm mb-3 flex items-center gap-1">
                <SlidersHorizontal className="w-4 h-4" /> Category
              </h3>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFilter("category", activeCategory === cat ? "" : cat);
                      setShowFilters(false);
                    }}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      activeCategory === cat ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-3">Material</h3>
              <div className="flex flex-col gap-1">
                {materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => {
                      setFilter("material", activeMaterial === mat ? "" : mat);
                      setShowFilters(false);
                    }}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      activeMaterial === mat ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-3">Color</h3>
              <div className="flex flex-col gap-1">
                {colors.map((col) => (
                  <button
                    key={col}
                    onClick={() => {
                      setFilter("color", activeColor === col ? "" : col);
                      setShowFilters(false);
                    }}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      activeColor === col ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg mb-2">No products found</p>
              <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
