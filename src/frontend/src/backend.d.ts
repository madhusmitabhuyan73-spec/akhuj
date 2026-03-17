import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: string;
    featured: boolean;
    stockStatus: StockStatus;
    name: string;
    description: string;
    category: Category;
    imageId?: string;
    priceCents: bigint;
}
export enum Category {
    accessory = "accessory",
    bundle = "bundle",
    vegetable = "vegetable"
}
export enum StockStatus {
    inStock = "inStock",
    limitedStock = "limitedStock",
    outOfStock = "outOfStock"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProduct(product: Product): Promise<void>;
    deleteProduct(id: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    isCallerAdmin(): Promise<boolean>;
    seedProducts(): Promise<void>;
    updateProduct(id: string, updatedProduct: Product): Promise<void>;
}
