import List "mo:core/List";
import Array "mo:core/Array";

actor {
  // --- Product type ---
  public type Product = {
    id : Nat;
    name : Text;
    price : Float;
    category : Text;
    images : [Text];
    description : Text;
    materials : Text;
    sizes : [Text];
    featured : Bool;
  };

  // --- Seed data: 12 luxury fashion products ---
  func seedProducts() : List.List<Product> {
    let list = List.empty<Product>();

    // Women's (4 products)
    list.add({
      id = 1;
      name = "Oversized Wool Blazer";
      price = 349.0;
      category = "women";
      images = [
        "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800",
        "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800"
      ];
      description = "A structured yet relaxed wool blazer with clean lapels and a timeless silhouette. Effortlessly transitions from day to evening.";
      materials = "80% Virgin Wool, 15% Polyamide, 5% Elastane";
      sizes = ["XS", "S", "M", "L", "XL"];
      featured = true;
    });

    list.add({
      id = 2;
      name = "Silk Slip Dress";
      price = 229.0;
      category = "women";
      images = [
        "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800",
        "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=800"
      ];
      description = "A fluid silk-satin slip dress with adjustable straps and a bias-cut finish. Minimal seaming for a pure, uninterrupted drape.";
      materials = "100% Silk Satin";
      sizes = ["XS", "S", "M", "L"];
      featured = true;
    });

    list.add({
      id = 3;
      name = "Tailored Trench Coat";
      price = 299.0;
      category = "women";
      images = [
        "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800",
        "https://images.unsplash.com/photo-1548624149-f9e714c9b4f9?w=800"
      ];
      description = "A modern reinterpretation of the classic trench. Belted waist, storm flaps, and a clean beige finish for the discerning wardrobe.";
      materials = "65% Cotton, 35% Polyester";
      sizes = ["XS", "S", "M", "L", "XL"];
      featured = true;
    });

    list.add({
      id = 4;
      name = "Wide-Leg Linen Trousers";
      price = 149.0;
      category = "women";
      images = [
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800",
        "https://images.unsplash.com/photo-1594938374385-0932fd92028c?w=800"
      ];
      description = "High-waisted wide-leg trousers in breathable washed linen. A sculptural silhouette with an effortlessly relaxed feel.";
      materials = "100% Washed Linen";
      sizes = ["XS", "S", "M", "L", "XL"];
      featured = false;
    });

    // Men's (3 products)
    list.add({
      id = 5;
      name = "Double-Breasted Suit Jacket";
      price = 299.0;
      category = "men";
      images = [
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
        "https://images.unsplash.com/photo-1555069519-127aadecd35a?w=800"
      ];
      description = "A sharp double-breasted jacket in fine Italian wool. Structured shoulders and a refined peak lapel for a commanding presence.";
      materials = "100% Italian Merino Wool";
      sizes = ["S", "M", "L", "XL", "XXL"];
      featured = true;
    });

    list.add({
      id = 6;
      name = "Relaxed Linen Shirt";
      price = 99.0;
      category = "men";
      images = [
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800",
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800"
      ];
      description = "A boxy-cut linen shirt with a minimalist collar and mother-of-pearl buttons. Relaxed yet intentional.";
      materials = "100% European Linen";
      sizes = ["S", "M", "L", "XL", "XXL"];
      featured = false;
    });

    list.add({
      id = 7;
      name = "Straight-Cut Chino";
      price = 129.0;
      category = "men";
      images = [
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800",
        "https://images.unsplash.com/photo-1542060748-10c28b62716f?w=800"
      ];
      description = "Precision-cut chinos in premium stretch cotton. A clean, straight leg that drapes effortlessly through the hip.";
      materials = "97% Cotton, 3% Elastane";
      sizes = ["28", "30", "32", "34", "36", "38"];
      featured = true;
    });

    // Kids (3 products)
    list.add({
      id = 8;
      name = "Mini Wool Coat";
      price = 89.0;
      category = "kids";
      images = [
        "https://images.unsplash.com/photo-1543570398-6b1912f8e9a3?w=800",
        "https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?w=800"
      ];
      description = "A miniature version of the classic overcoat — tailored wool blend, toggle closure, and a silhouette that means business.";
      materials = "70% Wool, 30% Polyester";
      sizes = ["2Y", "4Y", "6Y", "8Y", "10Y"];
      featured = true;
    });

    list.add({
      id = 9;
      name = "Cotton Knit Sweater";
      price = 59.0;
      category = "kids";
      images = [
        "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800",
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800"
      ];
      description = "A relaxed crew-neck knit in soft organic cotton. Available in oat and slate — colours that grow up with them.";
      materials = "100% Organic Cotton";
      sizes = ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"];
      featured = false;
    });

    list.add({
      id = 10;
      name = "Pleated Linen Shorts";
      price = 39.0;
      category = "kids";
      images = [
        "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800",
        "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800"
      ];
      description = "Lightweight pleated shorts in washed linen for effortless warm-weather dressing. An elastic waistband ensures all-day comfort.";
      materials = "100% Washed Linen";
      sizes = ["2Y", "4Y", "6Y", "8Y", "10Y"];
      featured = false;
    });

    // Sale (2 products)
    list.add({
      id = 11;
      name = "Cashmere Ribbed Turtleneck";
      price = 149.0;
      category = "sale";
      images = [
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800"
      ];
      description = "Fine-gauge cashmere in a slim ribbed turtleneck silhouette. Exceptional warmth with an incomparably soft hand.";
      materials = "100% Grade-A Cashmere";
      sizes = ["XS", "S", "M", "L", "XL"];
      featured = true;
    });

    list.add({
      id = 12;
      name = "Structured Canvas Tote";
      price = 49.0;
      category = "sale";
      images = [
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
      ];
      description = "A clean, structured tote in waxed canvas with vegetable-tanned leather handles. Minimal hardware, maximum presence.";
      materials = "Waxed Canvas, Vegetable-Tanned Leather";
      sizes = ["ONE SIZE"];
      featured = false;
    });

    list;
  };

  // --- Stable state ---
  let products : List.List<Product> = seedProducts();

  // --- Query: return all products ---
  public query func getAllProducts() : async [Product] {
    products.toArray();
  };

  // --- Query: return product by ID ---
  public query func getProductById(id : Nat) : async ?Product {
    products.find(func(p) { p.id == id });
  };

  // --- Query: return products filtered by category ---
  public query func getProductsByCategory(category : Text) : async [Product] {
    products.filter(func(p) { p.category == category }).toArray();
  };

  // --- Query: return featured products ---
  public query func getFeaturedProducts() : async [Product] {
    products.filter(func(p) { p.featured }).toArray();
  };
};
