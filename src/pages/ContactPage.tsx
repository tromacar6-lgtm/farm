import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Phone,
  Mail,
  MapPin,
  Zap,
  ArrowRight,
  CheckCircle,
  Globe,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const interestOptions = [
  "Heavy Machinery",
  "Irrigation Systems",
  "Precision Tech",
  "Parts & Service",
];

const regions = ["North America", "Western Europe", "APAC"];

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    jobTitle: "",
    region: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Submitted!",
      description: "Our team will contact you within 24 business hours.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Partner With Us</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Wholesale inquiries for modern agricultural machinery and equipment. Connect with our sales team to streamline your procurement.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl border border-border p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Business Inquiry Form</h2>
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  B2B Only
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Business Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      placeholder="Acme Agriculture"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobTitle">Job Title</Label>
                    <Input
                      id="jobTitle"
                      placeholder="Procurement Manager"
                      value={formData.jobTitle}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="region">Region / Location</Label>
                    <Input
                      id="region"
                      placeholder="e.g. Western Europe"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interest</Label>
                    <select
                      id="interest"
                      className="w-full h-11 px-3 rounded-lg border border-input bg-background text-sm"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    >
                      <option value="">Select category...</option>
                      {interestOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your inquiry details..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {/* Submit */}
                <div className="space-y-4">
                  <Button type="submit" size="lg" className="w-full md:w-auto">
                    Submit Inquiry
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="flex items-center gap-2 text-sm text-primary">
                    <CheckCircle className="h-4 w-4" />
                    Response guaranteed within 24 business hours.
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Card */}
            <div className="bg-card rounded-2xl border border-border p-8">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Sales Department</p>
                    <p className="font-semibold text-lg">+1 (800) 555-0199</p>
                    <p className="text-sm text-primary">Mon - Fri, 9am - 6pm EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Inquiries</p>
                    <p className="font-semibold">wholesale@agritech.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Headquarters</p>
                    <p className="font-semibold">1234 Harvest Blvd</p>
                    <p className="text-muted-foreground">Industrial District, IL 60601</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <a
                    href="#"
                    className="flex items-center justify-between text-primary font-semibold hover:underline"
                  >
                    <span className="flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      Urgent Support?
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 flex items-center justify-center relative overflow-hidden">
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Mock Roads */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Horizontal roads */}
                  <line x1="0" y1="30%" x2="100%" y2="35%" stroke="currentColor" strokeWidth="3" className="text-primary/20" />
                  <line x1="0" y1="65%" x2="100%" y2="60%" stroke="currentColor" strokeWidth="2" className="text-primary/15" />
                  {/* Vertical roads */}
                  <line x1="25%" y1="0" x2="28%" y2="100%" stroke="currentColor" strokeWidth="2" className="text-primary/15" />
                  <line x1="70%" y1="0" x2="65%" y2="100%" stroke="currentColor" strokeWidth="3" className="text-primary/20" />
                  {/* Diagonal connectors */}
                  <line x1="28%" y1="35%" x2="65%" y2="60%" stroke="currentColor" strokeWidth="2" className="text-primary/15" />
                </svg>

                {/* Location Markers */}
                <div className="absolute top-[20%] left-[20%] w-3 h-3 rounded-full bg-primary/40 animate-pulse" />
                <div className="absolute top-[70%] left-[75%] w-2 h-2 rounded-full bg-primary/30" />
                <div className="absolute top-[40%] left-[80%] w-2 h-2 rounded-full bg-primary/30" />

                {/* Chicago HQ Badge */}
                <div className="absolute top-4 left-4 bg-card px-3 py-1.5 rounded-full shadow-md flex items-center gap-2 z-10">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-medium">Chicago HQ</span>
                </div>

                {/* Main Pin with ripple effect */}
                <div className="relative">
                  <div className="absolute -inset-4 bg-primary/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                  <div className="absolute -inset-2 bg-primary/30 rounded-full" />
                  <MapPin className="h-12 w-12 text-primary relative z-10 drop-shadow-lg" />
                </div>

                {/* Scale indicator */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 text-xs text-muted-foreground bg-card/80 px-2 py-1 rounded">
                  <div className="w-8 h-0.5 bg-muted-foreground" />
                  <span>50 mi</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">Operating Regions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {regions.map((region) => (
                    <span
                      key={region}
                      className="px-3 py-1.5 bg-muted text-muted-foreground rounded-full text-sm"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
