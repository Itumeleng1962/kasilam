import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";

export function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      value: "hello@kasilam.co.za",
      description: "We'll respond within 24 hours",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+27 11 123 4567",
      description: "Mon-Fri 8AM - 6PM SAST",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "123 Nelson Mandela Square, Sandton",
      description: "Johannesburg, South Africa",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-all"
            >
              <div className="inline-flex w-16 h-16 rounded-2xl gradient-emerald items-center justify-center mb-6">
                <method.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{method.title}</h3>
              <p className="text-primary font-semibold mb-2">{method.value}</p>
              <p className="text-sm text-muted-foreground">{method.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input placeholder="John" className="rounded-xl bg-input-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input placeholder="Doe" className="rounded-xl bg-input-background border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="john@example.com" className="rounded-xl bg-input-background border-border" />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input type="tel" placeholder="+27 11 234 5678" className="rounded-xl bg-input-background border-border" />
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input placeholder="How can we help?" className="rounded-xl bg-input-background border-border" />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea
                  placeholder="Tell us more about your inquiry..."
                  className="rounded-xl bg-input-background border-border min-h-[150px]"
                />
              </div>
              <Button size="lg" className="w-full rounded-xl gradient-gold glow-gold">
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="glass rounded-2xl p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-background" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Business Hours</h3>
                  <div className="space-y-1 text-muted-foreground">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 2:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Live Chat</h3>
                  <p className="text-muted-foreground mb-4">
                    Get instant support from our team during business hours.
                  </p>
                  <Button variant="outline" className="rounded-xl border-border">
                    Start Chat
                  </Button>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                <a href="/support" className="block text-primary hover:underline">
                  How do I register my business?
                </a>
                <a href="/support" className="block text-primary hover:underline">
                  What are the fees?
                </a>
                <a href="/support" className="block text-primary hover:underline">
                  How does payment work?
                </a>
                <a href="/support" className="block text-primary hover:underline">
                  Can I get investor support?
                </a>
              </div>
            </div>

            <div className="glass rounded-2xl overflow-hidden">
              <div className="aspect-video bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.8987074736866!2d28.055132315019703!3d-26.107441783473824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e957459f334b52f%3A0x70e9e46ca3c27009!2sNelson%20Mandela%20Square!5e0!3m2!1sen!2sza!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
