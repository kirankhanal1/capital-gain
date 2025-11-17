import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  Award,
  ArrowRight,
  Eye,
  Target,
  Users2,
  HandCoins,
  BanknoteIcon,
  CircleUserIcon,
} from "lucide-react";
import aboutImage from "@/assets/about-us.jpg";
import viswanathsharma from "@/assets/viswa-nath-sharma.jpg";
import ashokpokhrel from "@/assets/ashok-pokhrel.jpg";

const About = () => {
  const teamMembers = [
    {
      name: "Viswa Nath Sharma",
      position: "Chairman",
      experience:
        " A visionary leader with over 40 experience years in of the financial sector, guiding strategic direction.",
      image: viswanathsharma,
    },
    {
      name: "Ashok Pokhrel",
      position: "Director",
      experience:
        "Managing Director of Nebico Limited, Director of Ant Investment Pvt. Ltd. More than a decade long expertise in capital market and private equity.",
      image: ashokpokhrel,
    },
  ];

  return (
    <section id="about" className="py-20 bg-blue-lighter">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Optimizing Growth, Managing Risk
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Tabs Content */}
          <div>
            <Tabs defaultValue="who-we-are" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="who-we-are">Who We Are</TabsTrigger>
                <TabsTrigger value="mission-vision">
                  Vision & Mission
                </TabsTrigger>
                <TabsTrigger value="our-team">Our Team</TabsTrigger>
              </TabsList>

              <TabsContent value="who-we-are" className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    Who We Are
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Capital Gain Investment Company Pvt. Ltd., is an investment
                    company based in Kathmandu with its registered office at
                    Balkhu, Ward No. 14, having its focused on building a
                    diversified portfolio across high-growth sectors in Nepal.
                    We aim to create long-term shareholder value by identifying
                    strategic investment opportunities and providing capital,
                    guidance, and network to our investees.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 mt-6">
                  <Card className="p-4 border-border/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                        <HandCoins className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          Equity Investments
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {" "}
                          Our core focus is on strategic equity investments in
                          both listed and non-listed companies.
                        </p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4 border-border/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                        <BanknoteIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          Income Generation
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          We prioritize dividend income alongside robust capital
                          appreciation
                        </p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4 border-border/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                        <CircleUserIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">
                          Diversified Portfolio
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {" "}
                          Our strength lies in strategic portfolio
                          diversification, underpinned by rigorous financial
                          projections
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="mission-vision" className="space-y-6">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Eye className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        Our Vision
                      </h3>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      To be a trusted and forward-looking investment partner in
                      Nepal’s economic transformation.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        Our Mission
                      </h3>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      <li>To drive responsible and profitable investments.</li>
                      <li>
                        To contribute to national development by fueling local
                        enterprises.
                      </li>
                      <li>
                        To deliver consistent and above-market returns for our
                        investors
                      </li>
                      <li>
                        To deliver consistent and above-market returns for our
                        investors
                      </li>
                    </p>
                  </div>

                  <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary-light/5 border-primary/20">
                    <h4 className="font-semibold text-foreground mb-3">
                      Our Core Values
                    </h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>
                        • <strong>Integrity</strong>
                      </li>
                      <li>
                        • <strong>Discipline</strong>
                      </li>
                      <li>
                        • <strong>Innovation</strong>
                      </li>
                      <li>
                        • <strong>Partnership</strong>
                      </li>
                    </ul>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="our-team" className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Leadership (Board of Directors)
                  </h3>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    Our experienced leadership team brings a wealth of expertise
                    and a proven track record in finance and investment
                    management.
                  </p>

                  <div className="grid grid-cols-1 gap-6">
                    {teamMembers.map((member, index) => (
                      <Card
                        key={index}
                        className="p-6 hover:shadow-lg transition-shadow duration-300 border-border/50"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center">
                              <img
                                src={member.image}
                                className="w-20 h-20 rounded-full"
                              />
                            </div>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-foreground mb-1">
                              {member.name}
                            </h4>
                            <p className="text-primary font-medium mb-2">
                              {member.position}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {member.experience}
                            </p>
                          </div>
                        </div>
                      </Card>
                      
                    ))}
                    <div className=" text-end mr-4">
                      <Link 
                        to="/team" 
                        className="inline-flex items-center text-primary/70 hover:text-primary font-medium transition-colors"
                      >
                        View All
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={aboutImage}
                alt="About Capital Gain Investment"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>

            {/* Floating Stats Card */}
            {/* <Card className="absolute -bottom-8 lg:-left-8 -left-0 p-6 bg-white shadow-2xl border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  NPR 250M
                </div>
                <div className="text-sm text-muted-foreground">
                  Paid-up Capital
                </div>
              </div>
            </Card>

            <Card className="absolute -top-8 lg:-right-6 -right-0 p-6 bg-white shadow-2xl border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">
                  NPR 500M
                </div>
                <div className="text-sm text-muted-foreground">
                  Issued Capital (Proposed)
                </div>
              </div>
            </Card> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
