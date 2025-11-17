import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight, TrendingUp, Shield, Target } from "lucide-react";
import { useState, useEffect } from "react";
import { type CarouselApi } from "@/components/ui/carousel";
import heroImage from "@/assets/hero-investment.jpg";
import aboutImage from "@/assets/about-us.jpg";
import growthIcon from "@/assets/growth-icon.jpg";
import dividendIcon from "@/assets/dividend.jpg";

const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: heroImage,
      title: "Consistent, Sustained and ",
      subtitle: "Higher Performance Return",
      description:
        "Our consistent efforts are aiming at transforming investments into exceptional outcomes.",
    },
    {
      image: growthIcon,
      title: "Predictable Dividends",
      subtitle: "Promised Value",
      description:
        "We ensuring consistent, policy-driven dividend distribution to our valued investors",
    },
    {
      image: dividendIcon,
      title: "Integrity in Governance",
      subtitle: "Strength in Returns",
      description:
        "Our governance framework ensures ethical practices, regulatory compliance, and long-term trust",
    },
    {
      image: aboutImage,
      title: "Expert and Strategic",
      subtitle: "Team Support",
      description:
        "Rely on a leadership team with a proven track record and deep market expertise.",
    },
  ];

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrentSlide(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    onSelect();

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        <Carousel
          className="w-full h-full"
          opts={{ loop: true }}
          setApi={setApi}
        >
          <CarouselContent className="-ml-0">
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index} className="pl-0 basis-full">
                <div className="relative w-full h-screen">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary-light/60"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 text-primary border-white/20 hover:bg-white/10" />
          <CarouselNext className="right-4 text-primary border-white/20 hover:bg-white/10" />
        </Carousel>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <TrendingUp className="w-4 h-4 mr-2 text-secondary" />
            <span className="text-sm font-medium">
              {/* Minimizing Risks, Maximizing Returns */}
              Turning Investments into Achievements
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            {heroSlides[currentSlide]?.title}
            <span className="block bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              {heroSlides[currentSlide]?.subtitle}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            {heroSlides[currentSlide]?.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <a href="/contact">Start Investing Today</a>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 text-primary hover:bg-white/10 px-8 py-4 text-lg backdrop-blur-sm"
            >
              <a href="/about">Learn More</a>
            </Button>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-3 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-secondary">20%+</div>
              <div className="text-white/80">Projected Return on Equity</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-secondary">200M</div>
              <div className="text-white/80">Dividend Distribution (2085)</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-secondary">NPR 1B</div>
              <div className="text-white/80">Authorized Capital (Proposed)</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
