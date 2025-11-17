import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TEAM } from "@/lib/team";
import { Linkedin, Twitter, Facebook, Instagram, MapPin, ArrowLeft } from "lucide-react";
import NotFound from "../NotFound";
import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TeamMemberPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = TEAM.find((m) => m.slug === slug);
  if (!member) return NotFound();

  return (
    <section>
      <Header />
      {/* Banner */}
      <div className="bg-background w-full h-[240px] bg-primary text-primary-foreground">
        <div className="container mx-auto h-full px-4 sm:px-6 lg:px-8">
          <div className="h-full flex items-end pb-6"></div>
        </div>
      </div>

      {/* Header card */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-12">
        {/* Back link */}
        <div className="mb-4">
          <Button
            asChild
            variant="default"
            size="sm"
            className="gap-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link to="/team">
              <ArrowLeft className="h-4 w-4" /> Back to Team
            </Link>
          </Button>
        </div>
        <Card className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border border-border">
              <img
                src={member.photo}
                alt={member.name}
                className="object-cover"
              />
            </div>

            {/* Main info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">
                    {member.name}
                  </h2>
                  <p className="text-muted-foreground">{member.role}</p>
                  {member.location ? (
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {member.location}
                    </p>
                  ) : null}
                </div>

                {/* Socials */}
                <div className="flex gap-2">
                  {member.socials?.linkedin ? (
                    <Button asChild variant="outline" size="icon">
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                  ) : null}
                  {member.socials?.twitter ? (
                    <Button asChild variant="outline" size="icon">
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    </Button>
                  ) : null}
                  {member.socials?.facebook ? (
                    <Button asChild variant="outline" size="icon">
                      <a
                        href={member.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Facebook className="h-4 w-4" />
                      </a>
                    </Button>
                  ) : null}
                  {member.socials?.instagram ? (
                    <Button asChild variant="outline" size="icon">
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>

              {/* Expertise chips */}
              {member.expertise?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.expertise.map((x) => (
                    <span
                      key={x}
                      className="text-xs rounded-full bg-primary/10 text-primary px-2 py-1"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              ) : null}

              {/* Bio */}
              {member.bio ? (
                <p className="mt-4 text-sm text-foreground/90 leading-6">
                  {member.bio}
                </p>
              ) : null}
            </div>
          </div>
        </Card>

        {/* Background / Summary */}
        {member.background?.summary ? (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-3 text-foreground">
              Background
            </h3>
            <Card className="p-6 text-sm text-foreground/90 leading-7">
              {member.background.summary}
            </Card>
          </div>
        ) : null}

        {/* Experience & Education */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h4 className="text-base font-semibold text-foreground">
              Experience
            </h4>
            <div className="mt-4 space-y-5">
              {member.background?.experience?.map((exp, i) => (
                <div key={i} className="border-l-2 border-border pl-4">
                  <p className="text-sm font-medium text-foreground">
                    {exp.title}
                  </p>
                  <p className="text-sm text-muted-foreground">{exp.company}</p>
                  <p className="text-xs text-muted-foreground">{exp.period}</p>
                  {exp.bullets?.length ? (
                    <ul className="mt-2 list-disc pl-4 text-sm text-foreground/85 space-y-1">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )) || (
                <p className="text-sm text-muted-foreground">No entries yet.</p>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <h4 className="text-base font-semibold text-foreground">
              Education
            </h4>
            <div className="mt-4 space-y-5">
              {member.background?.education?.map((ed, i) => (
                <div key={i} className="border-l-2 border-border pl-4">
                  <p className="text-sm font-medium text-foreground">
                    {ed.degree}
                  </p>
                  <p className="text-sm text-muted-foreground">{ed.school}</p>
                  {ed.period ? (
                    <p className="text-xs text-muted-foreground">{ed.period}</p>
                  ) : null}
                </div>
              )) || (
                <p className="text-sm text-muted-foreground">No entries yet.</p>
              )}
            </div>
          </Card>
        </div>
      </div>
      <Footer />
    </section>
  );
}
