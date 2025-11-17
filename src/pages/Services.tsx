// pages/Services.tsx  (or app/services/page.tsx for Next)
"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building,
  Home,
  TrendingUp,
  Leaf,
  FactoryIcon,
  SmartphoneNfc,
  HeartPulse,
  LucidePiggyBank,
  Pickaxe,
  BusFront,
} from "lucide-react";
import pitchdeck from "@/assets/Pitch_Deck.pdf";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type ServiceItem = {
  icon: any;
  title: string;
  description: string;
  features: string[];
  category:
    | "Real Sector"
    | "Finance"
    | "Technology"
    | "Infrastructure"
    | "Other";
};

const ALL_SERVICES: ServiceItem[] = [
  {
    icon: Leaf,
    title: "Agriculture and Agro-Industries",
    description:
      "Sustainable agriculture investments promoting organic farming.",
    features: ["Sustainable Returns", "Environmental Impact", "Food Security"],
    category: "Real Sector",
  },
  {
    icon: Building,
    title: "Infrastructure, Tourism and Hospitality",
    description:
      "Strategic investments in Nepal's growing infrastructure sector including roads, bridges, urban development projects, tourism and hospitality.",
    features: [
      "Public-Private Partnerships",
      "Sustainable Development",
      "Long-term Returns",
    ],
    category: "Infrastructure",
  },
  {
    icon: FactoryIcon,
    title: "Manufacturing and Processing",
    description:
      "Strategic investments in Nepal's growing manufacturing and processing industry sector.",
    features: ["Clean Energy", "Government Support", "High Returns"],
    category: "Real Sector",
  },
  {
    icon: SmartphoneNfc,
    title: "Information Communication and Technology",
    description:
      "Strategic investments in Nepal's growing information, communication and technology industry.",
    features: ["Innovation", "Scalability", "High Returns"],
    category: "Technology",
  },
  {
    icon: HeartPulse,
    title: "Education and Health",
    description:
      "Capitalizing on Nepal's education and health potential through strategic investments.",
    features: ["Impact", "Access", "Sustainability"],
    category: "Real Sector",
  },
  {
    icon: LucidePiggyBank,
    title: "Financial Services (BFI and Insurance)",
    description: "Premium investments in bank and financial institutions.",
    features: ["Portfolio Depth", "Regulation", "Income"],
    category: "Finance",
  },
  {
    icon: Pickaxe,
    title: "Mines and Minerals",
    description: "Premium investments in mines and minerals.",
    features: ["Resources", "Government Support", "High Returns"],
    category: "Real Sector",
  },
  {
    icon: BusFront,
    title: "Transportation",
    description:
      "Capitalizing on Nepal's transportation through strategic investments.",
    features: ["Connectivity", "Productivity", "Growth"],
    category: "Infrastructure",
  },
  {
    icon: Home,
    title: "Real Estate Ventures",
    description:
      "Premium real estate investments in commercial and residential properties across major cities.",
    features: ["Prime Locations", "Appreciation Value", "Rental Income"],
    category: "Real Sector",
  },
  {
    icon: TrendingUp,
    title: "Capital Market",
    description:
      "Professional trading and investment in stocks, debentures, and other financial instruments.",
    features: ["Portfolio Management", "Risk Assessment", "Market Analysis"],
    category: "Finance",
  },
];

const CATEGORIES: Array<ServiceItem["category"] | "All"> = [
  "All",
  "Real Sector",
  "Finance",
  "Technology",
  "Infrastructure",
  "Other",
];

export default function ServicesPage() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const services = useMemo(() => {
    if (active === "All") return ALL_SERVICES;
    return ALL_SERVICES.filter((s) => s.category === active);
  }, [active]);

  return (
    <section>
      <Header />
      <div className="bg-background container mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Our Investments
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Sector of Investments
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We offer strategic investment opportunities across multiple sectors,
            providing our clients with diversified portfolios and consistent
            returns.
          </p>
        </div>

        {/* Category filter (optional) */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={[
                  "px-3 py-1.5 rounded-full text-sm border transition",
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:text-primary hover:border-primary/40",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group p-6 hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {service.category}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary to-primary-light rounded-2xl py-12 px-6 md:py-20 md:px-12 text-white pb-[100px]">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your Investment Journey?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied investors who trust Capital Gain
            Investment for their wealth creation goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              asChild
            >
              <a href="/contact">Schedule Consultation</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-primary hover:bg-white/20 backdrop-blur-sm"
              asChild
            >
              <a href="#" download>
                Download Broucher
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="pt-20">
        <Footer />
      </div>
    </section>
  );
}
