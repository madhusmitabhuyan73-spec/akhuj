import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { type Product, StockStatus } from "../backend";
import { useCart } from "../context/CartContext";

interface Props {
  product: Product;
  index?: number;
}

function formatPrice(cents: bigint | number): string {
  const n = typeof cents === "bigint" ? Number(cents) : cents;
  return `$${(n / 100).toFixed(2)}`;
}

function StockBadge({ status }: { status: StockStatus }) {
  if (status === StockStatus.inStock)
    return (
      <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
        In Stock
      </Badge>
    );
  if (status === StockStatus.limitedStock)
    return (
      <Badge className="bg-amber-100 text-amber-800 border-amber-200 text-xs">
        Limited
      </Badge>
    );
  return (
    <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">
      Out of Stock
    </Badge>
  );
}

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export function ProductImageOrPlaceholder({
  imageId,
  name,
}: { imageId?: string; name: string }) {
  if (imageId) {
    return (
      <img
        src={imageId}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-secondary">
      <svg
        viewBox="0 0 64 64"
        className="w-16 h-16 text-primary opacity-40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-label="Vegetable placeholder"
        role="img"
      >
        <title>Vegetable placeholder</title>
        <path d="M32 8 C20 8, 10 18, 10 30 C10 42, 20 52, 32 56 C44 52, 54 42, 54 30 C54 18, 44 8, 32 8Z" />
        <path d="M32 8 C32 8, 28 20, 32 32 C36 44, 32 56, 32 56" />
        <path d="M20 20 C24 24, 28 28, 32 32" />
        <path d="M44 20 C40 24, 36 28, 32 32" />
      </svg>
    </div>
  );
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stockStatus === StockStatus.outOfStock) return;
    addItem({
      productId: product.id,
      name: product.name,
      priceCents: Number(product.priceCents),
      imageId: product.imageId,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
    >
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block group"
      >
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-lg transition-shadow duration-300">
          <div className="relative h-52 overflow-hidden bg-muted">
            <ProductImageOrPlaceholder
              imageId={product.imageId}
              name={product.name}
            />
            {product.featured && (
              <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
                Featured
              </span>
            )}
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-display font-semibold text-foreground text-sm leading-tight line-clamp-2">
                {product.name}
              </h3>
              <StockBadge status={product.stockStatus} />
            </div>
            <div className="flex items-center gap-0.5 mb-2">
              {STAR_KEYS.map((key, i) => (
                <Star
                  key={key}
                  className={`h-3 w-3 ${i < 4 ? "fill-gold text-gold" : "text-muted-foreground"}`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(24)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-primary font-display">
                {formatPrice(product.priceCents)}
              </span>
              <Button
                size="sm"
                className="h-8 text-xs gap-1"
                disabled={product.stockStatus === StockStatus.outOfStock}
                onClick={handleAddToCart}
                data-ocid="product.primary_button"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export { formatPrice, StockBadge };
