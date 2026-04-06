import { Link } from "react-router-dom";
import { ShoppingCart, MessageCircle, CheckCircle, ArrowRight, Star, Truck, Shield, Wrench, CreditCard, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products, formatPrice, getWhatsAppLink, categories } from "@/data/products";

import heroImage from "@/assets/hero-living-room.jpg";
import catLiving from "@/assets/category-living.jpg";
import catBedroom from "@/assets/category-bedroom.jpg";
import catDining from "@/assets/category-dining.jpg";
import catOffice from "@/assets/category-office.jpg";
import catOutdoor from "@/assets/category-outdoor.jpg";

const categoryImages: Record<string, string> = {
  "Living Room": catLiving,
  "Bedroom": catBedroom,
  "Dining": catDining,
  "Office": catOffice,
  "Outdoor": catOutdoor,
};

const heroSlides = [
  {
    headline: "Furniture That Makes Your House Feel Like",
    highlight: "Home",
    subtext: "Discover stylish, affordable and durable furniture for every room. Delivered across Kenya.",
    image: heroImage,
    alt: "Modern living room with stylish furniture by J&B Furniture Kenya",
  },
  {
    headline: "Transform Your Bedroom Into a",
    highlight: "Sanctuary",
    subtext: "Premium beds, wardrobes and bedroom sets crafted for comfort and elegance. Made for Kenyan homes.",
    image: catBedroom,
    alt: "Beautiful bedroom furniture by J&B Furniture Kenya",
  },
  {
    headline: "Dine Together, Create",
    highlight: "Memories",
    subtext: "Stunning dining tables and chairs built to bring your family together. Solid hardwood, lasting quality.",
    image: catDining,
    alt: "Elegant dining room furniture by J&B Furniture Kenya",
  },
];

const HomePage = () => {
  const featuredProducts = products.filter((p) => p.badge);
  const bestSellers = products.filter((p) => p.reviews > 80).slice(0, 4);
  const quickProduct = products[0];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <div>
      {/* SEO */}
      <title>J&B Furniture | Affordable Modern Furniture in Kenya</title>
      <meta name="description" content="Shop stylish, affordable and durable furniture for every room. Quality sofas, beds, dining sets delivered across Kenya. Pay with Mpesa." />

      {/* HERO SECTION */}
      <section className="relative">
        <div className="grid lg:grid-cols-2 min-h-[85vh]">
          {/* Left - Text Content */}
          <div className="flex flex-col justify-center px-6 py-10 lg:px-12 lg:py-16 bg-warm-white relative order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block text-xs font-bold tracking-widest text-primary uppercase mb-4 bg-primary/10 px-3 py-1 rounded-full">
                  J&B Furniture — Made for Kenyan Homes
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-4">
                  {slide.headline}{" "}
                  <span className="text-primary">{slide.highlight}</span>
                </h1>
                <p className="text-muted-foreground text-base lg:text-lg mb-8 max-w-md">
                  {slide.subtext}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link to="/shop">
                <Button size="lg" className="w-full sm:w-auto text-base px-8">
                  <ShoppingCart className="w-5 h-5 mr-2" /> Shop Furniture
                </Button>
              </Link>
              <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="w-full sm:w-auto btn-whatsapp text-base px-8">
                  <MessageCircle className="w-5 h-5 mr-2" /> Order via WhatsApp
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col sm:flex-row gap-3 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Pay with Mpesa</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Delivery across Kenya</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Quality guaranteed</span>
            </div>

            {/* Carousel controls */}
            <div className="flex items-center gap-3">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"}`}
                  />
                ))}
              </div>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right - Image Carousel */}
          <div className="relative h-[50vh] lg:h-auto overflow-hidden order-first lg:order-2">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={slide.image}
                alt={slide.alt}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7 }}
                className="w-full h-full object-cover absolute inset-0"
                width={1280}
                height={960}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-l from-charcoal/10 to-transparent" />

            {/* Floating Quick Purchase Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-auto lg:right-8 bg-card/95 backdrop-blur-sm rounded-xl border border-border shadow-lg p-4 max-w-xs"
            >
              <p className="text-xs font-bold text-primary mb-2">⚡ Quick Order from J&B</p>
              <div className="flex gap-3 items-center mb-3">
                <img src={quickProduct.image} alt={quickProduct.name} className="w-14 h-14 rounded-lg object-cover" />
                <div>
                  <p className="text-sm font-bold line-clamp-1">{quickProduct.name}</p>
                  <p className="text-primary font-bold">{formatPrice(quickProduct.price)}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link to={`/product/${quickProduct.id}`} className="flex-1">
                  <Button size="sm" className="w-full text-xs btn-mpesa">
                    <CreditCard className="w-3 h-3 mr-1" /> Mpesa Pay
                  </Button>
                </Link>
                <a href={getWhatsAppLink(quickProduct.name)} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="outline" className="btn-whatsapp text-xs">
                    <MessageCircle className="w-3 h-3" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CATEGORIES GRID */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-2">Shop by Category</h2>
          <p className="text-muted-foreground text-center mb-8">Find the perfect furniture for every room</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/shop?category=${encodeURIComponent(cat)}`}
                className="group relative aspect-[4/5] rounded-xl overflow-hidden card-hover"
              >
                <img
                  src={categoryImages[cat]}
                  alt={`${cat} Furniture Kenya`}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-primary-foreground font-bold text-lg">{cat}</h3>
                  <span className="text-primary-foreground/80 text-xs flex items-center gap-1">
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-12 lg:py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-2">Featured Products</h2>
          <p className="text-muted-foreground text-center mb-8">Handpicked furniture for your home</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold">Best Sellers</h2>
              <p className="text-muted-foreground">Most loved by our customers</p>
            </div>
            <Link to="/shop">
              <Button variant="outline" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-12 lg:py-20 bg-charcoal text-beige">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-10">Why Choose J&B Furniture</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Durable Materials", desc: "Built with solid hardwood and premium materials that last for years" },
              { icon: CreditCard, title: "Affordable Pricing", desc: "Quality furniture at prices that work for every Kenyan family" },
              { icon: Truck, title: "Delivery Across Kenya", desc: "We deliver to Nairobi and all major towns across Kenya" },
              { icon: Wrench, title: "Custom Furniture", desc: "Get furniture made to your exact specifications and style" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-beige/60 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-10">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Kamau", location: "Nairobi", text: "The Milano sofa is absolutely stunning! Great quality and the Mpesa payment was so convenient.", rating: 5 },
              { name: "James Ochieng", location: "Kisumu", text: "Ordered a dining set and it was delivered all the way to Kisumu. Beautiful craftsmanship.", rating: 5 },
              { name: "Grace Wanjiku", location: "Mombasa", text: "Got custom furniture made for my apartment. J&B understood exactly what I wanted. Highly recommend!", rating: 4 },
            ].map((review) => (
              <div key={review.name} className="bg-card rounded-xl p-6 border border-border">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-primary text-primary" : "text-muted"}`} />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm mb-4 leading-relaxed">"{review.text}"</p>
                <div>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-muted-foreground text-xs">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-12 lg:py-20 bg-primary/10">
        <div className="container mx-auto px-4 text-center max-w-lg">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">Get exclusive offers and new arrivals delivered to your inbox</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button type="submit" className="px-6">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
