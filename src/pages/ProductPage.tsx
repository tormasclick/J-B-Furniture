import { useParams, Link } from "react-router-dom";
import { ShoppingCart, MessageCircle, CreditCard, Star, Truck, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products, formatPrice, getWhatsAppLink } from "@/data/products";
import { useCart } from "@/context/CartContext";

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-lg mb-4">Product not found</p>
        <Link to="/shop"><Button>Back to Shop</Button></Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pb-24 lg:pb-8">
      <title>{product.name} | J&B Furniture Kenya</title>
      <meta name="description" content={`Buy ${product.name} at ${formatPrice(product.price)}. ${product.description.slice(0, 120)}`} />

      <div className="container mx-auto px-4 py-6">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="aspect-square rounded-xl overflow-hidden bg-secondary">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              width={800}
              height={800}
            />
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
                {product.badge}
              </span>
            )}
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <p className="text-foreground/80 leading-relaxed mb-6">{product.description}</p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Button size="lg" className="flex-1" onClick={() => addToCart(product)}>
                <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
              </Button>
              <Link to={`/checkout?product=${product.id}`} className="flex-1">
                <Button size="lg" className="w-full btn-mpesa">
                  <CreditCard className="w-5 h-5 mr-2" /> Buy Now with Mpesa
                </Button>
              </Link>
            </div>
            <a href={getWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer" className="block">
              <Button size="lg" variant="outline" className="w-full btn-whatsapp">
                <MessageCircle className="w-5 h-5 mr-2" /> Order via WhatsApp
              </Button>
            </a>

            {/* Trust */}
            <div className="flex gap-6 mt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Truck className="w-4 h-4" /> Free delivery Nairobi</span>
              <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> 1 year warranty</span>
            </div>

            {/* Specifications */}
            <div className="mt-8">
              <h2 className="font-bold text-lg mb-4">Specifications</h2>
              <div className="border border-border rounded-lg overflow-hidden">
                {Object.entries(product.specifications).map(([key, value], i) => (
                  <div key={key} className={`flex justify-between px-4 py-3 text-sm ${i % 2 === 0 ? "bg-secondary/50" : ""}`}>
                    <span className="text-muted-foreground">{key}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="mt-8 bg-primary/5 rounded-lg p-4">
              <h3 className="font-bold text-sm mb-2">Delivery Information</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Free delivery within Nairobi for orders above KSh 20,000</li>
                <li>• Delivery to other towns: KSh 1,500 - 5,000</li>
                <li>• Estimated delivery: 3-7 business days</li>
                <li>• Assembly service available</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky mobile CTA */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border px-4 py-3 flex gap-2 z-40">
        <Button className="flex-1" onClick={() => addToCart(product)}>
          <ShoppingCart className="w-4 h-4 mr-1" /> Add to Cart
        </Button>
        <Link to={`/checkout?product=${product.id}`} className="flex-1">
          <Button className="w-full btn-mpesa">
            <CreditCard className="w-4 h-4 mr-1" /> Mpesa
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ProductPage;
