import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building,
  Mountain,
  Home,
  TrendingUp,
  Leaf,
  MapPin,
  ArrowRight,
  FactoryIcon,
  SmartphoneNfc,
  HeartPulse,
  LucidePiggyBank,
  Pickaxe,
  BusFront,
} from "lucide-react";
import pitchdeck from "@/assets/Pitch_Deck.pdf";

const Services = () => {
  const services = [
    {
      icon: Leaf,
      title: "Agriculture and Agro-Industries",
      description:
        "Sustainable agriculture investments promoting organic farming.",
      features: [
        "Sustainable Returns",
        "Environmental Impact",
        "Food Security",
      ],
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
    },
    {
      icon: FactoryIcon,
      title: "Manufacturing and Processing",
      description:
        "Strategic investments in Nepal's growing manufacturing and processing industry sector.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: SmartphoneNfc,
      title: "Information Communication and Technology",
      description:
        "Strategic investments in Nepal's growing information, communication and technology industry.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: HeartPulse,
      title: "Education and Health",
      description:
        "Capitalizing on Nepal's education and health potential through strategic investments.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: LucidePiggyBank,
      title: "Financial Services (BFI and Insurance)",
      description: "Premium investments in bank and financial institutions.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: Pickaxe,
      title: "Mines and Minerals",
      description: "Premium investments in mines and minerals.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: BusFront,
      title: "Transportation",
      description:
        "Capitalizing on Nepal's transportation through strategic investments.",
      features: ["Clean Energy", "Government Support", "High Returns"],
    },
    {
      icon: Home,
      title: "Real Estate Ventures",
      description:
        "Premium real estate investments in commercial and residential properties across major cities.",
      features: ["Prime Locations", "Appreciation Value", "Rental Income"],
    },
    {
      icon: TrendingUp,
      title: "Capital Market",
      description:
        "Professional trading and investment in stocks, debentures, and other financial instruments.",
      features: ["Portfolio Management", "Risk Assessment", "Market Analysis"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Our Investments
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Sector of Investments
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We offer strategic investment opportunities across multiple sectors,
            providing our clients with diversified portfolios and consistent
            returns.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group p-6 hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20 relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                {/* <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul> */}
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 md:p-12 text-white">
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
            >
              <a href="/contact">Schedule Consultation</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-primary hover:bg-white/20 backdrop-blur-sm"
            >
              <a href="#" download>
                Download Broucher
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
