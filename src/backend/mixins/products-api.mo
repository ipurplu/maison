import Debug "mo:core/Debug";
import List "mo:core/List";
import Types "../types/products";
import ProductsLib "../lib/products";

module {
  public type Product = Types.Product;

  mixin (products : List.List<Product>) {
    /// Returns all products in the catalog
    public query func getAllProducts() : async [Product] {
      Debug.todo()
    };

    /// Returns a product by its id
    public query func getProductById(id : Nat) : async ?Product {
      Debug.todo()
    };

    /// Returns products filtered by category ('men' | 'women' | 'kids' | 'sale')
    public query func getProductsByCategory(category : Text) : async [Product] {
      Debug.todo()
    };

    /// Returns all featured products
    public query func getFeaturedProducts() : async [Product] {
      Debug.todo()
    };
  };
};
