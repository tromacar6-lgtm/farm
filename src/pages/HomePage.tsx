import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, CheckCircle, Globe, Cpu, Leaf, MapPin, ChevronRight, HelpCircle } from "lucide-react";
import heroImage from "@/assets/hero-tractor.jpg";
import tractorTech from "@/assets/tractor-tech.jpg";
import harvesterField from "@/assets/harvester-field.jpg";

const stats = [
  { value: "50+", label: "Countries Served", icon: Globe },
  { value: "20M+", label: "Units Shipped", icon: null },
  { value: "12", label: "Global Warehouses", icon: null },
  { value: "30+", label: "Years Experience", icon: null },
];

const values = [
  {
    title: "Unwavering Reliability",
    description: "In agriculture, timing is everything. Our logistics network guarantees 99.8% on-time delivery across all active routes.",
    icon: CheckCircle,
  },
  {
    title: "Technological Edge",
    description: "We exclusively distribute machinery equipped with the latest technology, IoT sensors, and autonomous capabilities.",
    icon: Cpu,
  },
  {
    title: "Sustainable Future",
    description: "Partnering with manufacturers committed to reducing carbon footprint and promoting regenerative farming.",
    icon: Leaf,
  },
];

const partners = [
  "AgcoCorp",
  "JohnDeere",
  "CNH Industrial",
  "Kubota",
  "Claas",
];

const faqs = [
  {
    question: "What types of agricultural machinery do you distribute?",
    answer: "We distribute a comprehensive range of agricultural equipment including tractors, harvesters, combines, irrigation systems, planters, seeders, and specialized attachments. Our catalog features products from leading manufacturers worldwide."
  },
  {
    question: "How does your wholesale partnership program work?",
    answer: "Our partnership program offers tiered pricing based on volume, dedicated account management, priority access to new inventory, real-time tracking, and flexible payment terms. Partners also receive exclusive access to pre-orders and limited stock items."
  },
  {
    question: "What are your minimum order requirements?",
    answer: "Minimum order requirements vary by product category and region. Generally, we work with orders starting from $50,000 for standard equipment. Contact our sales team for specific requirements based on your needs and location."
  },
  {
    question: "Do you provide warranty and after-sales support?",
    answer: "Yes, all machinery comes with manufacturer warranties ranging from 1-5 years depending on the product. We also offer extended warranty options, 24/7 technical documentation access, and a dedicated support portal for our partners."
  },
  {
    question: "What regions do you ship to?",
    answer: "We operate in over 50 countries across North America, Europe, Asia-Pacific, and select regions in South America and Africa. Our strategic hub locations in Rotterdam, Chicago, and Singapore enable efficient global distribution."
  },
  {
    question: "How long does delivery typically take?",
    answer: "Delivery times depend on your location and inventory availability. Standard deliveries within continental regions take 2-4 weeks. International shipments typically arrive within 6-8 weeks. Express options are available for urgent orders."
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Modern agricultural tractor in wheat field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6 animate-fade-in">
              ✦ Global Wholesale Partner You Can Trust
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-card leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Cultivating the{" "}
              <span className="text-primary">Future</span>{" "}
              of Agriculture
            </h1>

            <p className="text-lg text-card/80 mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              We provide global wholesale solutions for the modern age, connecting premium machinery manufacturers with distributors worldwide.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="lg" asChild>
                <Link to="/products">
                  Discover Our Network
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/about">View Capability Statement</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-surface-dark/90 backdrop-blur-sm border-t border-card/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-card/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Vision: Unifying the Global{" "}
                <span className="text-primary">Food Supply Chain</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                To be the world's most reliable supply chain partner, ensuring food security through efficient logistics. We envision a future where borders don't limit the availability of essential agricultural technology.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                  <span>Zero-waste logistics commitment</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                  <span>AI-driven demand forecasting</span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src={harvesterField}
                alt="Combine harvester in wheat field"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src={tractorTech}
                alt="GPS technology in tractor cabin"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-2 text-primary font-semibold mb-4">
                <Leaf className="h-5 w-5" />
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Empowering Growth Through Precision
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Empowering farmers and distributors with precision technology, robust machinery, and unwavering support. We don't just ship equipment; we deliver the capacity to feed nations.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Read our full capability statement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Core Values Driving Our Network
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The pillars that sustain our partnerships and promises
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-card rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-primary/30"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Network Section */}
      <section className="py-24 bg-surface-dark text-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Global Logistics Network
              </h2>
              <p className="text-card/70 text-lg mb-8 leading-relaxed">
                Our strategic hubs in Europe, Asia, and the Americas enable us to deliver heavy machinery within weeks, not months. Visualize our active trade routes.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
                  Active Routes
                </span>
                <span className="px-4 py-2 bg-card/10 text-card/80 rounded-full text-sm font-medium">
                  Hub Locations
                </span>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-card/60 text-sm">Nearest Port</p>
                    <p className="font-semibold">Rotterdam</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-card/60 text-sm">North America Hub</p>
                    <p className="font-semibold">Chicago</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-primary/10 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Globe className="h-16 w-16 text-primary mx-auto mb-4 animate-float" />
                  <p className="text-card/60">Interactive Network Map</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-primary font-semibold mb-4">
              <HelpCircle className="h-5 w-5" />
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about partnering with AgriWholesale
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-lg transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button asChild>
              <Link to="/contact">
                Contact Our Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Scale Your Inventory?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join our network of verified distributors. Get access to premium machinery stock, real-time tracking, and dedicated support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/contact">
                Become a Partner
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">Download Brochure</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
