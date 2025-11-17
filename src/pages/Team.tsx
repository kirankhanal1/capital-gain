"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { TEAM, type TeamMember } from "@/lib/team";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TeamPage() {
  // Show all members without category filters

  return (
    <section>
      <Header />
      {/* Hero */}
      <div className="text-center pt-32 bg-background">
        <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
          Our Team
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Team of Experts
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Our experienced team brings a wealth of expertise and a proven track
          record in finance and investment management.
        </p>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Members Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEAM.map((m) => (
            <MemberCard key={m.slug} member={m} />
          ))}
          {TEAM.length === 0 && (
            <Card className="p-8 text-center text-muted-foreground">
              No team members found.
            </Card>
          )}
        </div>
      </div>

      <Footer />
    </section>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <Card className="group overflow-hidden border-border/60 hover:shadow-xl transition-all">
      {/* photo */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={member.photo}
          alt={member.name}
          className="object-contain transition-transform duration-500 group-hover:scale-105 h-[300px] w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
      </div>

      {/* content */}
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-foreground">
            {member.name}
          </h3>
          <div className="inline-flex items-center gap-2">
            {member.socials?.facebook && (
              <a
                href={member.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            )}
            {member.socials?.twitter && (
              <a
                href={member.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            )}
            {member.socials?.instagram && (
              <a
                href={member.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {member.socials?.linkedin && (
              <a
                href={member.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>

        <div className="mt-2 flex flex-col  justify-between gap-2">
          <div className="text-xs text-muted-foreground line-clamp-2">
            {member.bio}
          </div>
          <Button asChild size="sm" className="gap-1">
            <Link to={`/team/${member.slug}`}>
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
