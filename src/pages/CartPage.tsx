import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, MessageCircle, CreditCard, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatPrice, getWhatsAppCartLink } from "@/data/products";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center pb-24">
        <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">Discover our beautiful furniture collection</p>
        <Link to="/shop"><Button>Shop Now</Button></Link>
      </div>
    );
  }

  const deliveryEstimate = totalPrice >= 20000 ? "Free (Nairobi)" : "KSh 1,500 - 5,000";
  const whatsappLink = getWhatsAppCartLink(
    items.map((i) => ({ name: i.product.name, quantity: i.quantity, price: i.product.price }))
  );

  return (
    <div className="container mx-auto px-4 py-8 pb-24 lg:pb-8">
      <title>Shopping Cart | J&B Furniture</title>
      <h1 className="text-2xl font-bold mb-6">Shopping Cart ({totalItems} items)</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 bg-card rounded-xl p-4 border border-border">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" loading="lazy" />
              </Link>
              <div className="flex-1">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-bold text-sm hover:text-primary">{product.name}</h3>
                </Link>
                <p className="text-primary font-bold mt-1">{formatPrice(product.price)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-border rounded-lg">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-2 hover:bg-secondary">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-sm font-medium">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-2 hover:bg-secondary">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">{formatPrice(product.price * quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-xl border border-border p-6 h-fit sticky top-20">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryEstimate}</span></div>
            <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
              <span>Total</span><span className="text-primary">{formatPrice(totalPrice)}</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Link to="/checkout" className="block">
              <Button size="lg" className="w-full btn-mpesa">
                <CreditCard className="w-5 h-5 mr-2" /> Checkout with Mpesa
              </Button>
            </Link>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block">
              <Button size="lg" variant="outline" className="w-full btn-whatsapp">
                <MessageCircle className="w-5 h-5 mr-2" /> Checkout via WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
