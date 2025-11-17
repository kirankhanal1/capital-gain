import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Target,
  Eye,
  HandCoins,
  BanknoteIcon,
  CircleUserIcon,
  TrendingUp,
  Building2,
  Users2,
  Award,
  ArrowRight,
} from "lucide-react";
import aboutImage from "@/assets/about-us.jpg";
import viswanathsharma from "@/assets/viswa-nath-sharma.jpg";
import ashokpokhrel from "@/assets/ashok-pokhrel.jpg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Viswa Nath Sharma",
      position: "Chairman",
      experience:
        "A visionary leader with over 40 years of experience in the financial sector, guiding strategic direction.",
      image: viswanathsharma,
    },
    {
      name: "Ashok Pokhrel",
      position: "Director",
      experience:
        "Managing Director of Nebico Limited;  Director of Ant Investment Pvt. Ltd.; over a decade in capital markets and private equity.",
      image: ashokpokhrel,
    },
  ];

  return (
    <section>
      {/* Hero */}
      <Header />
      <div className="text-center pt-32 bg-background">
        <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
          About Us
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Who We Are
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Our experienced team brings a wealth of expertise and a proven track
          record in finance and investment management.
        </p>
      </div>

      {/* Intro Stats */}
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="p-6 border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">NPR 250M</p>
                <p className="text-sm text-muted-foreground">Paid‑up Capital</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">NPR 500M</p>
                <p className="text-sm text-muted-foreground">
                  Issued Capital (Proposed)
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-6 border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  Multi‑Sector
                </p>
                <p className="text-sm text-muted-foreground">
                  Diversified portfolio focus
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div> */}

      {/* Your original About section + extras */}
      <div className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Tabs */}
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
                      About Capital Gain
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Capital Gain Investment Company Pvt. Ltd. is an investment
                      company based in Kathmandu (registered office at Balkhu,
                      Ward No. 14). We focus on building a diversified portfolio
                      across high‑growth sectors in Nepal, creating long‑term
                      value by funding and guiding promising businesses.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 mt-6">
                    <Card className="p-4 border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <HandCoins className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            Equity Investments
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Strategic equity positions in listed and private
                            companies.
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4 border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <BanknoteIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            Income Generation
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Dividend income alongside disciplined capital
                            appreciation.
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4 border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <CircleUserIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            Diversified Portfolio
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Risk‑balanced allocation backed by rigorous
                            projections.
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="mission-vision" className="space-y-6">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Eye className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">
                          Our Vision
                        </h3>
                      </div>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        To be a trusted, forward-looking investment partner in
                        Nepal’s economic transformation.
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">
                          Our Mission
                        </h3>
                      </div>
                      <ul className="text-lg text-muted-foreground leading-relaxed list-disc pl-6">
                        <li>Drive responsible and profitable investments.</li>
                        <li>
                          Fuel local enterprises to support national
                          development.
                        </li>
                        <li>
                          Deliver consistent, above‑market returns for
                          investors.
                        </li>
                        <li>Build enduring partnerships with founders.</li>
                      </ul>
                    </div>

                    <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                      <h4 className="font-semibold text-foreground mb-3">
                        Our Core Values
                      </h4>
                      <ul className="space-y-1 text-muted-foreground">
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
                      Our leadership team brings deep experience in finance,
                      governance, and operations.
                    </p>

                    <div className="grid grid-cols-1 gap-6">
                      {teamMembers.map((member, i) => (
                        <Card
                          key={i}
                          className="p-6 hover:shadow-lg transition-shadow duration-300 border-border/50"
                        >
                          <div className="flex items-start gap-4">
                            <img
                              src={member.image as unknown as string}
                              alt={member.name}
                              className="w-20 h-20 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="text-lg font-semibold text-foreground">
                                {member.name}
                              </h4>
                              <p className="text-primary font-medium">
                                {member.position}
                              </p>
                              <p className="text-muted-foreground text-sm mt-2">
                                {member.experience}
                              </p>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right: Image + floating stats */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={aboutImage as unknown as string}
                  alt="About Capital Gain Investment"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Timeline */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h3 className="text-xl font-semibold text-foreground mb-6">
          Our Journey
        </h3>
        <div className="space-y-6">
          {[
            {
              year: "2021",
              text: "Founded with a vision to invest responsibly across Nepal’s high‑growth sectors.",
            },
            {
              year: "2022",
              text: "Company raise its capital base.",
            },
            {
              year: "2023",
              text: "Invested in Hydro and Tourism.",
            },
            {
              year: "2024",
              text: "Expanded its investment base to manufacturing.",
            },
            {
              year: "2024",
              text: "Grow the business across Nepal.",
            },
          ].map((t) => (
            <div key={t.year} className="flex gap-4">
              <div className="w-20 pt-1 text-sm font-medium text-primary">
                {t.year}
              </div>
              <div className="flex-1 border-l-2 border-border pl-4 text-muted-foreground">
                {t.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs (native details/summary = no extra deps) */}
      {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h3 className="text-xl font-semibold text-foreground mb-6">
          Frequently Asked Questions
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[
            {
              q: "Which sectors do you invest in?",
              a: "We focus on diversified, high‑growth sectors such as infrastructure, ICT, manufacturing, education/health, capital markets, and more.",
            },
            {
              q: "What’s your investment horizon?",
              a: "We take a long‑term, fundamentals‑driven approach aimed at sustainable value creation and income generation.",
            },
            {
              q: "Do you support portfolio companies beyond capital?",
              a: "Yes—governance, strategic planning, leadership hiring, and market access are core to our partnership model.",
            },
            {
              q: "How can we pitch our company?",
              a: "Reach out via the contact page or email; we’ll share our investment criteria and evaluation process.",
            },
          ].map((f, i) => (
            <Card key={i} className="p-4">
              <details>
                <summary className="cursor-pointer font-medium text-foreground">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            </Card>
          ))}
        </div>
      </div> */}

      {/* CTA */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="text-center bg-gradient-to-r from-primary to-primary-light rounded-2xl py-12 px-6 md:py-20 md:px-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to partner with us?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            We’re always keen to meet founders and operators building resilient,
            long‑term value in Nepal.
          </p>
          <Button size="lg" variant="secondary" className="font-semibold gap-2">
            <a href="/contact">Get in touch</a>
          </Button>
        </div>
      </div>
      <Footer />
    </section>
  );
}
