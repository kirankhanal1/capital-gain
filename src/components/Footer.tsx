import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import Logo from "@/assets/logo.png";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Investments", href: "/investments" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Infrastructure Development", href: "/investments" },
    { name: "Hydropower Projects", href: "/investments" },
    { name: "Real Estate", href: "/investments" },
    { name: "Capital Market", href: "/investments" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex items-center justify-center">
                <img src={Logo} className="w-10 h-10 bg-white border rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">Capital Gain</span>
                <span className="text-xs text-primary-foreground/80 -mt-1">
                  Investment Company Pvt. Ltd
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed ">
            Providing innovative, transparent, and reliable investment solutions designed to help individuals, businesses, and institutions achieve sustainable growth.
            </p>
            {/* <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-primary-foreground/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Investment Areas</h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get In Touch</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href="tel:+9779851172721"
                  className="text-primary-foreground/80"
                >
                  +977 9851172721
                </a>
              </div>
              {/* <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href="mailto:corporate.capitalgain@capitalgain.com.np"
                  className="text-primary-foreground/80"
                >
                  corporate@capitalgain.com.np
                </a>
              </div> */}
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a
                  href="mailto:corporate.capitalgain@gmail.com"
                  className="text-primary-foreground/80"
                >
                  corporate.capitalgain@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <span className="text-primary-foreground/80">
                  Balkhu, Kathmandu, Nepal
                </span>
              </div>
            </div>

            {/* Newsletter */}
            {/* <div>
              <h4 className="font-semibold mb-3">Newsletter</h4>
              <p className="text-sm text-primary-foreground/80 mb-4">
                Subscribe for investment updates and market insights.
              </p>
              <div className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button size="sm" variant="secondary" className="flex-shrink-0">
                  Subscribe
                </Button>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-primary-foreground/80">
              © 2025 Capital Gain Investment Company Pvt. Ltd. All rights
              reserved.
            </div>
            <div className="text-sm text-primary-foreground/80">
              Developed By:{" "}
              <a href="https://www.cosmotechintl.com" target="_blank">
                Cosmotech International Pvt. Ltd.
              </a>
            </div>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
