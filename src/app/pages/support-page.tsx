import { useState } from "react";
import { motion } from "motion/react";
import { Search, Book, MessageCircle, FileText, HelpCircle, ChevronDown } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function SupportPage() {
  const categories = [
    { icon: Book, title: "Getting Started", count: 12 },
    { icon: FileText, title: "Account & Billing", count: 8 },
    { icon: MessageCircle, title: "Selling on KASILAM", count: 15 },
    { icon: HelpCircle, title: "Technical Support", count: 10 },
  ];

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How do I create an account on KASILAM?",
          a: "Creating an account is simple! Click the 'Join Ecosystem' button, fill in your business details, and verify your email address. Once verified, you can start listing products or browsing the marketplace immediately.",
        },
        {
          q: "What types of businesses can join KASILAM?",
          a: "We welcome all types of businesses - from individual entrepreneurs to established companies. Whether you're selling products, offering services, or both, KASILAM provides the platform you need to reach customers across South Africa.",
        },
        {
          q: "Is there a fee to join KASILAM?",
          a: "Joining KASILAM is free! We offer a 30-day trial period where you can explore all features. After that, we charge a small commission on sales (15%) and offer optional premium features for enhanced visibility and analytics.",
        },
      ],
    },
    {
      category: "Selling on KASILAM",
      questions: [
        {
          q: "How do I list my products?",
          a: "Navigate to your business dashboard, click 'Products', then 'Add New Product'. Upload high-quality images, set your price, add a detailed description, and publish. Your product will be live immediately after review.",
        },
        {
          q: "How do payments work?",
          a: "We use secure payment processing through leading South African payment providers. When a customer purchases your product, the payment is held securely and transferred to your business account after delivery confirmation, minus our commission.",
        },
        {
          q: "How long does it take to get paid?",
          a: "Payments are processed within 2-3 business days after the customer confirms receipt of their order. You can track all pending and completed payments in your dashboard under 'Analytics'.",
        },
        {
          q: "Can I offer discounts and promotions?",
          a: "Yes! You can create various types of promotions including percentage discounts, buy-one-get-one offers, and flash sales. Set these up in your product management section.",
        },
      ],
    },
    {
      category: "Account & Billing",
      questions: [
        {
          q: "How do I upgrade my account?",
          a: "Go to Settings > Subscription and choose from our premium plans. Upgrading gives you access to advanced analytics, priority customer support, and featured placement in search results.",
        },
        {
          q: "Can I change my business information?",
          a: "Yes, you can update your business details, contact information, and banking details anytime through your account settings. Some changes may require verification.",
        },
        {
          q: "How do I view my transaction history?",
          a: "All your transactions are available in the Analytics section of your dashboard. You can filter by date, export reports, and view detailed breakdowns of your revenue and commissions.",
        },
      ],
    },
    {
      category: "Technical Support",
      questions: [
        {
          q: "The app isn't loading properly. What should I do?",
          a: "First, try clearing your browser cache and cookies. If the issue persists, try using a different browser or device. Contact our support team if you continue experiencing issues.",
        },
        {
          q: "How do I reset my password?",
          a: "Click 'Forgot Password' on the login page, enter your email address, and follow the instructions sent to your email. If you don't receive the email, check your spam folder or contact support.",
        },
        {
          q: "Can I use KASILAM on mobile?",
          a: "Yes! KASILAM is fully responsive and works on all devices. We also have mobile apps coming soon for iOS and Android for an even better experience.",
        },
      ],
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
            How can we <span className="text-primary">help you?</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Search our knowledge base or browse categories below
          </p>

          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for articles, guides, or topics..."
              className="pl-14 h-14 rounded-2xl bg-card border-border text-lg"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="inline-flex w-16 h-16 rounded-2xl gradient-emerald items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <category.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground">{category.count} articles</p>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          
          <div className="space-y-8">
            {faqs.map((section, sectionIndex) => (
              <div key={section.category}>
                <h3 className="text-2xl font-bold mb-4 text-primary">{section.category}</h3>
                <Accordion type="single" collapsible className="space-y-3">
                  {section.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${sectionIndex}-${index}`}
                      className="glass rounded-xl px-6 border-0"
                    >
                      <AccordionTrigger className="hover:no-underline py-4 text-left">
                        <span className="font-semibold">{faq.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Still need help?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our support team is here to help
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-xl gradient-gold glow-gold">
              <MessageCircle className="w-5 h-5 mr-2" />
              Live Chat
            </Button>
            <Button size="lg" variant="outline" className="rounded-xl border-border">
              Contact Support
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
