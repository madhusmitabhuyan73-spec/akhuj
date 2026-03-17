import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ProductImageOrPlaceholder } from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalCents } = useCart();
  const shipping = totalCents >= 5000 ? 0 : 599;
  const grandTotal = totalCents + shipping;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10" data-ocid="cart.page">
      <Link
        to="/catalog"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
        data-ocid="cart.link"
      >
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </Link>

      <h1 className="font-display text-4xl font-bold text-foreground mb-8">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24"
          data-ocid="cart.empty_state"
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Your cart is empty
          </h2>
          <p className="text-muted-foreground mb-6">
            Add some fresh organic goodness to your cart!
          </p>
          <Link to="/catalog">
            <Button size="lg" className="gap-2" data-ocid="cart.primary_button">
              <ShoppingBag className="h-4 w-4" /> Start Shopping
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4" data-ocid="cart.list">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-4 bg-card border border-border rounded-xl p-4"
                  data-ocid={`cart.item.${i + 1}`}
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <ProductImageOrPlaceholder
                      imageId={item.imageId}
                      name={item.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm mb-1 truncate">
                      {item.name}
                    </h3>
                    <p className="text-primary font-bold">
                      {formatPrice(item.priceCents)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => removeItem(item.productId)}
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <div className="flex items-center gap-2 border border-border rounded-lg">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        data-ocid={`cart.secondary_button.${i + 1}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-semibold w-6 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        data-ocid={`cart.primary_button.${i + 1}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div
            className="bg-card border border-border rounded-xl p-6 h-fit"
            data-ocid="cart.panel"
          >
            <h2 className="font-display text-xl font-bold text-foreground mb-5">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(totalCents)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span
                  className={
                    shipping === 0 ? "text-primary font-medium" : "font-medium"
                  }
                >
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Add {formatPrice(5000 - totalCents)} more for free shipping
                </p>
              )}
            </div>
            <Separator className="my-4" />
            <div className="flex justify-between font-bold text-base mb-5">
              <span>Total</span>
              <span className="text-primary text-lg">
                {formatPrice(grandTotal)}
              </span>
            </div>
            <Button
              className="w-full font-semibold"
              size="lg"
              disabled
              data-ocid="cart.submit_button"
            >
              Checkout (Coming Soon)
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              🔒 Secure & encrypted checkout
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
