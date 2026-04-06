import { Shield, Truck, Heart, Wrench } from "lucide-react";

const AboutPage = () => (
  <div className="pb-24 lg:pb-8">
    <title>About Us | J&B Furniture Kenya</title>
    <meta name="description" content="J&B Furniture is a Kenyan furniture brand delivering stylish, durable, and affordable furniture for modern homes across Kenya." />

    {/* Hero */}
    <section className="bg-charcoal text-beige py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h1 className="text-3xl lg:text-4xl font-bold mb-4">About J&B Furniture</h1>
        <p className="text-beige/70 text-lg leading-relaxed">
          J&B Furniture is a Kenyan furniture brand dedicated to delivering stylish, durable, and affordable furniture for modern homes. Our mission is to help families create beautiful spaces with furniture that lasts.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl font-bold mb-6">Our Story</h2>
        <div className="space-y-4 text-foreground/80 leading-relaxed">
          <p>
            Founded in Nairobi, J&B Furniture started with a simple vision: to make beautiful, quality furniture accessible to every Kenyan home. We believe that your living space should reflect your personality and bring you joy every single day.
          </p>
          <p>
            Our skilled craftsmen combine traditional woodworking techniques with modern design principles to create pieces that are both functional and beautiful. From our workshop in Nairobi, we serve customers across the entire country.
          </p>
          <p>
            Every piece of J&B furniture goes through rigorous quality checks to ensure durability and finish. We source our materials responsibly and work with local artisans to support the Kenyan economy.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-12 lg:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-10">What We Stand For</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Shield, title: "Quality First", desc: "Premium materials and expert craftsmanship in every piece" },
            { icon: Heart, title: "Customer Love", desc: "Your satisfaction is our top priority, always" },
            { icon: Truck, title: "Nationwide Delivery", desc: "We deliver to all corners of Kenya" },
            { icon: Wrench, title: "Custom Made", desc: "Furniture built exactly to your specifications" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default AboutPage;
