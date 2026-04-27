import Debug "mo:core/Debug";

module {
  public type Product = {
    id : Nat;
    name : Text;
    price : Float;
    category : Text; // 'men' | 'women' | 'kids' | 'sale'
    images : [Text]; // array of Unsplash URLs
    description : Text;
    materials : Text;
    sizes : [Text]; // e.g. ['XS','S','M','L','XL']
    featured : Bool;
  };
};
