import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Sprout, Trash2, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Category, type Product, StockStatus } from "../backend";
import { StockBadge, formatPrice } from "../components/ProductCard";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllProducts,
  useCreateProduct,
  useDeleteProduct,
  useIsCallerAdmin,
  useSeedProducts,
  useUpdateProduct,
} from "../hooks/useQueries";

type FormData = {
  name: string;
  category: Category;
  description: string;
  priceCents: string;
  stockStatus: StockStatus;
  featured: boolean;
  imageId: string;
};

const defaultForm: FormData = {
  name: "",
  category: Category.vegetable,
  description: "",
  priceCents: "",
  stockStatus: StockStatus.inStock,
  featured: false,
  imageId: "",
};

function generateId(): string {
  return `prod_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function AdminPage() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: products, isLoading: productsLoading } = useAllProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const seedProducts = useSeedProducts();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(defaultForm);
  const [imagePreview, setImagePreview] = useState<string>("");

  if (!identity) {
    return (
      <div
        className="max-w-lg mx-auto px-4 py-20 text-center"
        data-ocid="admin.section"
      >
        <div className="text-5xl mb-4">🔒</div>
        <h2 className="font-display text-2xl font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground">
          Please log in to access the admin panel.
        </p>
      </div>
    );
  }

  if (adminLoading) {
    return (
      <div
        className="flex items-center justify-center py-20"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        className="max-w-lg mx-auto px-4 py-20 text-center"
        data-ocid="admin.error_state"
      >
        <div className="text-5xl mb-4">🚫</div>
        <h2 className="font-display text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground">
          You don't have admin permissions to access this page.
        </p>
      </div>
    );
  }

  const openCreate = () => {
    setEditingProduct(null);
    setForm(defaultForm);
    setImagePreview("");
    setModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      priceCents: String(Number(product.priceCents)),
      stockStatus: product.stockStatus,
      featured: product.featured,
      imageId: product.imageId ?? "",
    });
    setImagePreview(product.imageId ?? "");
    setModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setImagePreview(dataUrl);
      setForm((prev) => ({ ...prev, imageId: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const triggerImageUpload = () => {
    document.getElementById("imageUpload")?.click();
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.priceCents) {
      toast.error("Name and price are required");
      return;
    }
    const priceCents = BigInt(
      Math.round(Number.parseFloat(form.priceCents) * 100),
    );
    const product: Product = {
      id: editingProduct?.id ?? generateId(),
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      priceCents,
      stockStatus: form.stockStatus,
      featured: form.featured,
      imageId: form.imageId || undefined,
    };
    try {
      if (editingProduct) {
        await updateProduct.mutateAsync({ id: editingProduct.id, product });
        toast.success("Product updated!");
      } else {
        await createProduct.mutateAsync(product);
        toast.success("Product created!");
      }
      setModalOpen(false);
    } catch {
      toast.error("Failed to save product.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct.mutateAsync(deleteTarget);
      toast.success("Product deleted.");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete product.");
    }
  };

  const handleSeed = async () => {
    try {
      await seedProducts.mutateAsync();
      toast.success("Sample products seeded!");
    } catch {
      toast.error("Failed to seed products.");
    }
  };

  const isSaving = createProduct.isPending || updateProduct.isPending;

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10"
      data-ocid="admin.page"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary/70">
            Management
          </span>
          <h1 className="font-display text-4xl font-bold text-foreground mt-1">
            Admin Panel
          </h1>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleSeed}
            disabled={seedProducts.isPending}
            className="gap-1.5"
            data-ocid="admin.secondary_button"
          >
            {seedProducts.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sprout className="h-4 w-4" />
            )}
            Seed Products
          </Button>
          <Button
            onClick={openCreate}
            className="gap-1.5"
            data-ocid="admin.primary_button"
          >
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </div>
      </div>

      {productsLoading ? (
        <div
          className="flex justify-center py-12"
          data-ocid="admin.loading_state"
        >
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : products && products.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border border-border rounded-xl overflow-hidden"
        >
          <Table data-ocid="admin.table">
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead className="w-16">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, i) => (
                <TableRow key={product.id} data-ocid={`admin.row.${i + 1}`}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted">
                      {product.imageId ? (
                        <img
                          src={product.imageId}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <Sprout className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize text-xs">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-bold text-primary">
                    {formatPrice(product.priceCents)}
                  </TableCell>
                  <TableCell>
                    <StockBadge status={product.stockStatus} />
                  </TableCell>
                  <TableCell>
                    {product.featured ? (
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        Yes
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        No
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => openEdit(product)}
                        data-ocid={`admin.edit_button.${i + 1}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(product.id)}
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      ) : (
        <div
          className="text-center py-16 border border-dashed border-border rounded-xl"
          data-ocid="admin.empty_state"
        >
          <Sprout className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">
            No products yet
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Start by seeding sample products or adding one manually.
          </p>
          <Button
            onClick={openCreate}
            className="gap-1.5"
            data-ocid="admin.primary_button"
          >
            <Plus className="h-4 w-4" /> Add First Product
          </Button>
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg" data-ocid="admin.dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto pr-1">
            <div>
              <Label className="mb-1.5 block">Product Image</Label>
              <button
                type="button"
                className="w-full border-2 border-dashed border-border rounded-xl h-32 flex items-center justify-center cursor-pointer hover:border-primary transition-colors overflow-hidden"
                onClick={triggerImageUpload}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") triggerImageUpload();
                }}
                data-ocid="admin.dropzone"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <Upload className="h-6 w-6 text-muted-foreground mx-auto mb-1" />
                    <span className="text-sm text-muted-foreground">
                      Click to upload image
                    </span>
                  </div>
                )}
              </button>
              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
                data-ocid="admin.upload_button"
              />
            </div>
            <div>
              <Label htmlFor="prod-name" className="mb-1.5 block">
                Name *
              </Label>
              <Input
                id="prod-name"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="e.g. Organic Heirloom Tomatoes"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label className="mb-1.5 block">Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, category: v as Category }))
                }
              >
                <SelectTrigger data-ocid="admin.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={Category.vegetable}>Vegetable</SelectItem>
                  <SelectItem value={Category.accessory}>Accessory</SelectItem>
                  <SelectItem value={Category.bundle}>Bundle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="prod-desc" className="mb-1.5 block">
                Description
              </Label>
              <Textarea
                id="prod-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Describe the product..."
                rows={3}
                data-ocid="admin.textarea"
              />
            </div>
            <div>
              <Label htmlFor="prod-price" className="mb-1.5 block">
                Price ($)
              </Label>
              <Input
                id="prod-price"
                type="number"
                step="0.01"
                min="0"
                value={form.priceCents}
                onChange={(e) =>
                  setForm((p) => ({ ...p, priceCents: e.target.value }))
                }
                placeholder="e.g. 3.99"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label className="mb-1.5 block">Stock Status</Label>
              <Select
                value={form.stockStatus}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, stockStatus: v as StockStatus }))
                }
              >
                <SelectTrigger data-ocid="admin.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={StockStatus.inStock}>In Stock</SelectItem>
                  <SelectItem value={StockStatus.limitedStock}>
                    Limited Stock
                  </SelectItem>
                  <SelectItem value={StockStatus.outOfStock}>
                    Out of Stock
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="featured" className="cursor-pointer">
                Featured Product
              </Label>
              <Switch
                id="featured"
                checked={form.featured}
                onCheckedChange={(v) => setForm((p) => ({ ...p, featured: v }))}
                data-ocid="admin.switch"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSaving}
              className="gap-1.5"
              data-ocid="admin.save_button"
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {editingProduct ? "Save Changes" : "Create Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="admin.modal">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The product will be permanently
              removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin.confirm_button"
            >
              {deleteProduct.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-1" />
              ) : null}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
