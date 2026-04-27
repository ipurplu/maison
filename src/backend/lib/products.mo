import Debug "mo:core/Debug";
import List "mo:core/List";
import Types "../types/products";

module {
  public type Product = Types.Product;

  /// Returns all products as an immutable array
  public func getAllProducts(products : List.List<Product>) : [Product] {
    Debug.todo()
  };

  /// Returns a single product by id, or null if not found
  public func getProductById(products : List.List<Product>, id : Nat) : ?Product {
    Debug.todo()
  };

  /// Returns all products matching the given category
  public func getProductsByCategory(products : List.List<Product>, category : Text) : [Product] {
    Debug.todo()
  };

  /// Returns all products marked as featured
  public func getFeaturedProducts(products : List.List<Product>) : [Product] {
    Debug.todo()
  };

  /// Builds and returns the pre-populated sample product list
  public func seedProducts() : List.List<Product> {
    Debug.todo()
  };
};
