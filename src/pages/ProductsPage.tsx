import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Heart,
  ArrowRight,
  Fuel,
  Gauge,
  Settings,
  Download,
} from "lucide-react";
import productTractor from "@/assets/product-tractor.jpg";
import productHarvester from "@/assets/product-harvester.jpg";
import productIrrigation from "@/assets/product-irrigation.jpg";
import agriproX500 from "@/assets/agripro-x500.png";
import titanium8R from "@/assets/titanium-8r.png";
import dronePlanter from "@/assets/drone-planter.png";
import pivotmaster500 from "@/assets/pivotmaster-500.png";
import compact4m from "@/assets/compact-4m-utility.webp";
import trackstar9rt from "@/assets/trackstar-9rt.jpg";
import maxplanter24r from "@/assets/maxplanter-24r.webp";

const categories = [
  { name: "Tractors", count: 12, checked: true },
  { name: "Harvesters", count: 8, checked: false },
  { name: "Planters", count: 5, checked: false },
  { name: "Irrigation", count: 4, checked: false },
];

const powerOptions = [
  { name: "< 100 HP", checked: false },
  { name: "100 - 300 HP", checked: true },
  { name: "300+ HP", checked: false },
];

const products = [
  {
    id: 1,
    name: "John Deere 8R 370",
    category: "Tractor Series",
    tag: "New",
    tagColor: "bg-primary",
    image: productTractor,
    specs: { hp: "370 HP", fuel: "Diesel", features: ["AutoPowr™", "GPS Ready"] },
    description: "The 8R Series Tractors are built to excel in the field and on the road.",
  },
  {
    id: 2,
    name: "AgriPro Combine X9",
    category: "Harvesters",
    tag: null,
    image: productHarvester,
    specs: { hp: "630 HP", fuel: "50ft Header", features: ["420 bu", "ActiveVision"] },
    description: "High-capacity harvesting for large scale operations with minimal grain loss.",
  },
  {
    id: 3,
    name: "MaxPlanter 24R",
    category: "Seeding",
    tag: "Low Stock",
    tagColor: "bg-accent",
    image: maxplanter24r,
    specs: { hp: "60ft Width", fuel: "Liquid Fert", features: ["High Speed"] },
    description: "Precision planting at high speeds. Designed for consistent seed depth.",
  },
  {
    id: 4,
    name: "PivotMaster 500",
    category: "Irrigation",
    tag: null,
    image: pivotmaster500,
    specs: { hp: "500m Radius", fuel: "Remote Ctrl", features: ["Solar Option"] },
    description: "Efficient water distribution system with IoT connectivity for real-time monitoring.",
  },
  {
    id: 5,
    name: "Compact 4M Series",
    category: "Utility Tractors",
    tag: null,
    image: compact4m,
    specs: { hp: "65 HP", fuel: "Hydrostatic", features: ["Loader Ready"] },
    description: "Versatile utility tractor perfect for small farms and landscaping needs.",
  },
  {
    id: 6,
    name: "TrackStar 9RT",
    category: "Track Tractors",
    tag: "Deal",
    tagColor: "bg-accent",
    image: trackstar9rt,
    specs: { hp: "570 HP", fuel: "2-Track", features: ["Low Compaction"] },
    description: "Maximum power transfer to the ground with minimal soil disturbance.",
  },
];

const newArrivals = [
  { name: "AgriPro X500", subtitle: "Guidance System V2", tag: "New", tagColor: "bg-primary", image: agriproX500 },
  { name: "Titanium 8R", subtitle: "450 HP Powerhouse", tag: "Hot", tagColor: "bg-accent", image: titanium8R },
  { name: "Drone Planter V2", subtitle: "AI Powered Analysis", tag: "Tech", tagColor: "bg-primary", image: dronePlanter },
];

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-surface-dark text-card py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-card/60 mb-4">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary">Products</Link>
            <span>/</span>
            <span className="text-card">Equipment Catalog</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Equipment Fleet</h1>
          <p className="text-card/70 max-w-xl">
            Premium agricultural machinery designed for efficiency, power, and modern farming needs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-8">
          {/* Main Content */}
          <main className="flex-1">
            {/* New Arrivals */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">New Arrivals</h2>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg border border-border hover:bg-muted transition-colors">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button className="p-2 rounded-lg border border-border hover:bg-muted transition-colors">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {newArrivals.map((item) => (
                  <div
                    key={item.name}
                    className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-all group cursor-pointer"
                  >
                    <div className="aspect-video bg-muted rounded-lg mb-3 relative overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 right-2 px-2 py-1 ${item.tagColor} text-primary-foreground text-xs font-medium rounded`}>
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-1">{item.name}</h3>
                    <p className="text-primary text-sm">{item.subtitle}</p>
                    <Link to="#" className="text-sm text-muted-foreground hover:text-primary mt-2 inline-block">
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all group"
                >
                  {/* Image */}
                  <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                    {product.tag && (
                      <span className={`absolute top-3 right-3 px-2 py-1 ${product.tagColor} text-primary-foreground text-xs font-medium rounded`}>
                        {product.tag}
                      </span>
                    )}
                    <button className="absolute top-3 left-3 p-2 bg-card/80 backdrop-blur-sm rounded-full hover:bg-card transition-colors">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                    </button>
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-primary text-sm font-medium mb-1">{product.category}</p>
                    <h3 className="font-bold text-lg mb-2">{product.name}</h3>

                    {/* Specs */}
                    <div className="flex flex-wrap gap-3 mb-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Gauge className="h-4 w-4 text-primary" />
                        {product.specs.hp}
                      </span>
                      <span className="flex items-center gap-1">
                        <Fuel className="h-4 w-4" />
                        {product.specs.fuel}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.specs.features.map((feat) => (
                        <span key={feat} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Settings className="h-3 w-3" />
                          {feat}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    <Button className="w-full" asChild>
                      <Link to="/contact">
                        Request Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-surface-dark text-card py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-card/70 mb-8">
            Download our full 2024 catalog to see our complete inventory, including custom attachments and legacy parts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg">
              <Download className="mr-2 h-5 w-5" />
              Download Catalog
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/contact">Contact Sales Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
