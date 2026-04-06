import { useState } from "react";
import { Upload, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const CustomFurniturePage = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-md pb-24">
        <Send className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Quote Request Sent!</h1>
        <p className="text-muted-foreground">Our team will contact you within 24 hours with a custom quote.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-24 lg:pb-8 max-w-2xl">
      <title>Custom Furniture | J&B Furniture Kenya</title>
      <meta name="description" content="Request custom-made furniture in Kenya. Tell us your design, dimensions and style. Quality craftsmanship by J&B Furniture." />

      <h1 className="text-2xl lg:text-3xl font-bold mb-2">Custom Furniture</h1>
      <p className="text-muted-foreground mb-8">Tell us what you need and we'll build it for you. Share your vision and we'll bring it to life.</p>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Your Name</label>
              <input required className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Phone Number</label>
              <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="0712 345 678" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Furniture Type</label>
            <select required className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">Select type</option>
              <option>Sofa / Couch</option>
              <option>Bed Frame</option>
              <option>Dining Table & Chairs</option>
              <option>Wardrobe / Closet</option>
              <option>Office Desk</option>
              <option>Bookshelf</option>
              <option>TV Stand</option>
              <option>Kitchen Cabinet</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Preferred Dimensions</label>
            <input className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g., 200cm x 90cm x 80cm" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Upload Inspiration Photo</label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
              <input type="file" accept="image/*" className="hidden" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Description</label>
            <textarea
              required
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px]"
              placeholder="Describe your dream furniture: style, material, color preferences, special requirements..."
            />
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full">
          Request Quote
        </Button>
      </form>
    </div>
  );
};

export default CustomFurniturePage;
