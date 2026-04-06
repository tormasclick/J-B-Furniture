import { Link, useLocation } from "react-router-dom";
import { Home, Grid3X3, ShoppingCart, MessageCircle, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const MobileBottomBar = () => {
  const location = useLocation();
  const { totalItems } = useCart();

  const links = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Grid3X3, label: "Categories", path: "/shop" },
    { icon: ShoppingCart, label: "Cart", path: "/cart", badge: totalItems },
    { icon: MessageCircle, label: "WhatsApp", path: "https://wa.me/254700000000", external: true },
    { icon: User, label: "Account", path: "/account" },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around h-16">
        {links.map(({ icon: Icon, label, path, badge, external }) => {
          const isActive = location.pathname === path;
          const Component = external ? "a" : Link;
          const props = external
            ? { href: path, target: "_blank", rel: "noopener noreferrer" }
            : { to: path };

          return (
            <Component
              key={label}
              {...(props as any)}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 relative transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              {badge ? (
                <span className="absolute -top-1 right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {badge}
                </span>
              ) : null}
              <span className="text-[10px] font-medium">{label}</span>
            </Component>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomBar;
