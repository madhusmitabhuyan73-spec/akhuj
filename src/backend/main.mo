import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Data Types
  public type Category = {
    #vegetable;
    #accessory;
    #bundle;
  };

  public type StockStatus = {
    #inStock;
    #outOfStock;
    #limitedStock;
  };

  public type Product = {
    id : Text;
    name : Text;
    category : Category;
    description : Text;
    priceCents : Nat;
    stockStatus : StockStatus;
    imageId : ?Text;
    featured : Bool;
  };

  module Product {
    public func compareByPriceCents(product1 : Product, product2 : Product) : Order.Order {
      Int.compare(product1.priceCents, product2.priceCents);
    };
  };

  // State
  let products = Map.empty<Text, Product>();

  // Product Management
  public shared ({ caller }) func createProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    if (products.containsKey(product.id)) {
      Runtime.trap("Product with this ID already exists");
    };
    products.add(product.id, product);
  };

  public query func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        product;
      };
    };
  };

  public shared ({ caller }) func updateProduct(id : Text, updatedProduct : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found");
    };
    products.add(id, updatedProduct);
  };

  public shared ({ caller }) func deleteProduct(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (_) {
        products.remove(id);
      };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getProductsByCategory(category : Category) : async [Product] {
    let iter = products.values().filter(
      func(product) { product.category == category }
    );
    iter.toArray();
  };

  public query func getFeaturedProducts() : async [Product] {
    let iter = products.values().filter(
      func(product) { product.featured }
    );
    iter.toArray();
  };

  // Init products
  public type UploadImageArgs = {
    fileName : Text;
    chunkSize : Nat;
    totalChunks : Nat;
    contentType : Text;
  };

  // Seed Products
  public shared ({ caller }) func seedProducts() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed products");
    };

    let sampleProducts : [Product] = [
      {
        id = "1";
        name = "Organic Carrots";
        category = #vegetable;
        description = "Fresh organic carrots";
        priceCents = 299;
        stockStatus = #inStock;
        imageId = null;
        featured = true;
      },
      {
        id = "2";
        name = "Gardening Gloves";
        category = #accessory;
        description = "Durable gardening gloves";
        priceCents = 799;
        stockStatus = #limitedStock;
        imageId = null;
        featured = false;
      },
      {
        id = "3";
        name = "Vegetable Bundle";
        category = #bundle;
        description = "Assorted organic vegetables";
        priceCents = 1999;
        stockStatus = #inStock;
        imageId = null;
        featured = true;
      },
    ];

    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };
  };
};
