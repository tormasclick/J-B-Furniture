import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-charcoal text-beige pb-20 lg:pb-0">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <img src={logo} alt="J&B Furniture" className="h-12 w-auto mb-4 brightness-150" />
          <p className="text-beige/70 text-sm leading-relaxed">
            Stylish, durable, and affordable furniture for modern Kenyan homes. Delivered across Kenya.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2">
            {["Shop", "Custom Furniture", "About Us", "Contact"].map((link) => (
              <Link
                key={link}
                to={`/${link.toLowerCase().replace(/ /g, "-").replace("about-us", "about").replace("custom-furniture", "custom")}`}
                className="text-beige/70 hover:text-primary transition-colors text-sm"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Categories</h3>
          <div className="flex flex-col gap-2">
            {["Living Room", "Bedroom", "Dining", "Office", "Outdoor"].map((cat) => (
              <Link
                key={cat}
                to={`/shop?category=${encodeURIComponent(cat)}`}
                className="text-beige/70 hover:text-primary transition-colors text-sm"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <div className="flex flex-col gap-3 text-sm text-beige/70">
            <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" /> +254 700 000 000
            </a>
            <a href="https://wa.me/254700000000" className="flex items-center gap-2 hover:text-primary transition-colors">
              <MessageCircle className="w-4 h-4" /> WhatsApp Order
            </a>
            <a href="mailto:info@jbfurniture.co.ke" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" /> info@jbfurniture.co.ke
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Nairobi, Kenya
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-beige/10 mt-8 pt-6 text-center text-sm text-beige/50">
        © {new Date().getFullYear()} J&B Furniture. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
