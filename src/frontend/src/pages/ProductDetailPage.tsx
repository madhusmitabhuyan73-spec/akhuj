import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Shield, ShoppingCart, Star, Truck } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { StockStatus } from "../backend";
import {
  ProductImageOrPlaceholder,
  StockBadge,
  formatPrice,
} from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useProduct } from "../hooks/useQueries";

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const { data: product, isLoading, isError } = useProduct(id);
  const { addItem } = useCart();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Skeleton className="h-6 w-24 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="h-96 rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-20 text-center"
        data-ocid="product.error_state"
      >
        <div className="text-5xl mb-4">🌿</div>
        <h2 className="font-display text-2xl font-bold mb-2">
          Product not found
        </h2>
        <p className="text-muted-foreground mb-6">
          This product may have been removed or is unavailable.
        </p>
        <Link to="/catalog">
          <Button data-ocid="product.primary_button">Back to Catalog</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      priceCents: Number(product.priceCents),
      imageId: product.imageId,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10"
      data-ocid="product.page"
    >
      <Link
        to="/catalog"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
        data-ocid="product.link"
      >
        <ArrowLeft className="h-4 w-4" /> Back to catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="h-96 rounded-2xl overflow-hidden bg-muted border border-border">
            <ProductImageOrPlaceholder
              imageId={product.imageId}
              name={product.name}
            />
          </div>
          <div className="flex gap-2 mt-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-20 h-20 rounded-lg overflow-hidden bg-muted border border-border cursor-pointer hover:border-primary transition-colors"
              >
                <ProductImageOrPlaceholder
                  imageId={product.imageId}
                  name={product.name}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="capitalize text-xs">
              {product.category}
            </Badge>
            <StockBadge status={product.stockStatus} />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`h-4 w-4 ${s <= 4 ? "fill-gold text-gold" : "text-muted-foreground"}`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-1">
              4.0 (24 reviews)
            </span>
          </div>

          <div className="text-4xl font-display font-bold text-primary mb-5">
            {formatPrice(product.priceCents)}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex gap-3 mb-6">
            <Button
              size="lg"
              className="flex-1 gap-2 font-semibold"
              disabled={product.stockStatus === StockStatus.outOfStock}
              onClick={handleAddToCart}
              data-ocid="product.primary_button"
            >
              <ShoppingCart className="h-5 w-5" />
              {product.stockStatus === StockStatus.outOfStock
                ? "Out of Stock"
                : "Add to Cart"}
            </Button>
          </div>

          <div className="border border-border rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Truck className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Free delivery on orders over $50</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary flex-shrink-0" />
              <span>100% certified organic &amp; pesticide-free</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
