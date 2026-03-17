import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Category } from "../backend";
import ProductCard from "../components/ProductCard";
import { useAllProducts, useProductsByCategory } from "../hooks/useQueries";

type Filter = "all" | Category;

const filters: { label: string; value: Filter }[] = [
  { label: "All Products", value: "all" },
  { label: "Vegetables", value: Category.vegetable },
  { label: "Accessories", value: Category.accessory },
  { label: "Bundles", value: Category.bundle },
];

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const allQuery = useAllProducts();
  const catQuery = useProductsByCategory(
    activeFilter !== "all" ? activeFilter : null,
  );
  const query = activeFilter === "all" ? allQuery : catQuery;
  const products = query.data ?? [];
  const isLoading = query.isLoading;

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10"
      data-ocid="catalog.page"
    >
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
          Our Catalog
        </span>
        <h1 className="font-display text-4xl font-bold text-foreground mt-1">
          Shop Organic
        </h1>
        <p className="text-muted-foreground mt-2">
          Explore our full range of certified organic produce and
          eco-accessories.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mb-8" data-ocid="catalog.tab">
        <SlidersHorizontal className="h-5 w-5 text-muted-foreground self-center mr-1" />
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={activeFilter === f.value ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(f.value)}
            className="rounded-full"
            data-ocid="catalog.tab"
          >
            {f.label}
          </Button>
        ))}
      </div>
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {SKELETON_KEYS.map((k) => (
            <div key={k} className="space-y-3">
              <Skeleton className="h-52 w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          data-ocid="catalog.list"
        >
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20" data-ocid="catalog.empty_state">
          <div className="text-5xl mb-4">🌿</div>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground mb-4">
            Try a different category or check back soon.
          </p>
          <Button
            onClick={() => setActiveFilter("all")}
            data-ocid="catalog.primary_button"
          >
            View All
          </Button>
        </div>
      )}
    </div>
  );
}
