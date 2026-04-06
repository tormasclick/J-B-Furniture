import { useState } from "react";
import { CreditCard, Phone, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

const counties = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Nyeri",
  "Machakos", "Kiambu", "Kajiado", "Uasin Gishu", "Kilifi", "Kwale",
];

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", county: "", town: "", address: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-md pb-24">
        <CheckCircle className="w-16 h-16 text-mpesa mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Payment Request Sent!</h1>
        <p className="text-muted-foreground mb-2">
          Check your phone for the Mpesa STK push notification and enter your PIN to complete payment.
        </p>
        <div className="bg-mpesa/10 rounded-lg p-4 mt-6 text-sm">
          <p className="font-bold text-mpesa mb-1">Mpesa Instructions:</p>
          <p>1. You will receive a prompt on <strong>{form.phone}</strong></p>
          <p>2. Enter your Mpesa PIN to confirm</p>
          <p>3. You'll receive a confirmation SMS</p>
        </div>
        <p className="text-muted-foreground text-sm mt-6">Order total: <strong>{formatPrice(totalPrice)}</strong></p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-24 lg:pb-8 max-w-2xl">
      <title>Mpesa Checkout | J&B Furniture</title>
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <CreditCard className="w-6 h-6 text-mpesa" /> Mpesa Checkout
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-bold text-lg">Delivery Details</h2>

          <div>
            <label className="text-sm font-medium mb-1 block">Full Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block flex items-center gap-1">
              <Phone className="w-4 h-4" /> Phone Number (Mpesa)
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="0712 345 678"
              type="tel"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">County</label>
              <select
                required
                value={form.county}
                onChange={(e) => setForm({ ...form, county: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select county</option>
                {counties.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Town</label>
              <input
                required
                value={form.town}
                onChange={(e) => setForm({ ...form, town: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Town / Estate"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block flex items-center gap-1">
              <MapPin className="w-4 h-4" /> Delivery Address
            </label>
            <textarea
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[80px]"
              placeholder="Building name, street, landmarks..."
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex justify-between text-sm py-2">
              <span>{product.name} × {quantity}</span>
              <span className="font-medium">{formatPrice(product.price * quantity)}</span>
            </div>
          ))}
          <div className="border-t border-border mt-3 pt-3 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary">{formatPrice(totalPrice)}</span>
          </div>
        </div>

        <div className="bg-mpesa/10 rounded-lg p-4 text-sm text-center">
          <p className="font-bold text-mpesa">Pay with Mpesa</p>
          <p className="text-muted-foreground">Enter your Mpesa number and confirm payment on your phone.</p>
        </div>

        <Button type="submit" size="lg" className="w-full btn-mpesa text-lg">
          Pay {formatPrice(totalPrice)} with Mpesa
        </Button>
      </form>
    </div>
  );
};

export default CheckoutPage;
