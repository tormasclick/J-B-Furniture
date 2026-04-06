import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8 pb-24 lg:pb-8">
      <title>Contact Us | J&B Furniture Kenya</title>
      <meta name="description" content="Contact J&B Furniture Kenya. Call, WhatsApp or visit us in Nairobi. We're here to help with your furniture needs." />

      <h1 className="text-2xl lg:text-3xl font-bold mb-8">Contact Us</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6 space-y-4">
            <h2 className="font-bold text-lg">Get in Touch</h2>
            <a href="tel:+254700000000" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Call Us</p>
                <p className="font-medium">+254 700 000 000</p>
              </div>
            </a>
            <a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors">
              <div className="w-10 h-10 rounded-full bg-whatsapp/10 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-whatsapp" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">WhatsApp</p>
                <p className="font-medium">+254 700 000 000</p>
              </div>
            </a>
            <a href="mailto:info@jbfurniture.co.ke" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">info@jbfurniture.co.ke</p>
              </div>
            </a>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">Nairobi, Kenya</p>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-secondary rounded-xl aspect-video flex items-center justify-center border border-border">
            <div className="text-center text-muted-foreground">
              <MapPin className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Map - Nairobi, Kenya</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card rounded-xl border border-border p-6">
          {submitted ? (
            <div className="text-center py-10">
              <Send className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
              <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <h2 className="font-bold text-lg">Send a Message</h2>
              <div>
                <label className="text-sm font-medium mb-1 block">Name</label>
                <input required className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <input required type="email" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Phone</label>
                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="0712 345 678" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Message</label>
                <textarea required className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px]" placeholder="How can we help you?" />
              </div>
              <Button type="submit" size="lg" className="w-full">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
