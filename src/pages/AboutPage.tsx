import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Cpu, Leaf, Users, Target, Award, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-tractor.jpg";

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

const milestones = [
  { year: "1993", event: "Founded as a regional tractor distributor" },
  { year: "2005", event: "Expansion into European markets" },
  { year: "2012", event: "Launch of digital ordering platform" },
  { year: "2018", event: "Opening of Asia-Pacific hub" },
  { year: "2023", event: "Reached 50+ countries served" },
];

const team = [
  { name: "Sarah Johnson", role: "Chief Executive Officer", image: null },
  { name: "Michael Chen", role: "Head of Operations", image: null },
  { name: "Emma Williams", role: "Global Sales Director", image: null },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-lg">From regional distributor to global powerhouse</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex gap-6 items-start"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-primary" />
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-16 bg-border" />
                    )}
                  </div>
                  <div className="bg-card rounded-xl p-6 border border-border shadow-sm flex-1 -mt-1">
                    <span className="text-primary font-bold text-lg">{milestone.year}</span>
                    <p className="text-muted-foreground mt-1">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-muted-foreground text-lg">The leaders steering our global growth</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-8 text-center border border-border hover:border-primary/30 transition-all"
              >
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface-dark text-card">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join Our Network?
          </h2>
          <p className="text-card/70 text-lg mb-8 max-w-2xl mx-auto">
            Become part of our global distributor network and get exclusive access to the latest agricultural machinery.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Become a Partner
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
