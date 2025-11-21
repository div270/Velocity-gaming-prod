import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, ExternalLink, Calendar, Users, Award } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Events = () => {
  const rules = [
    {
      title: "General Rules",
      content: [
        "Tournament is open to all registered players only",
        "Team size: 5 players + 1 optional substitute",
        "All matches will be played strictly on café PCs",
        "Players must report 15 minutes before match time",
        "Late arrival beyond 10 minutes = walkover for the opponent",
        "Organizers hold full rights to settle disputes. Their decision is final"
      ]
    },
    {
      title: "Match Format",
      content: [
        "Maps will be chosen randomly from a pre-selected map pool",
        "Group Stage: BO1",
        "Semifinals: BO1",
        "Finals: Best of 3 (BO3)",
        "Overtime will follow standard Valorant overtime rules"
      ]
    },
    {
      title: "Player Conduct",
      content: [
        "Toxicity, screaming, threats, insults, or abusive behaviour are strictly prohibited",
        "Intentional disconnects, AFK, trolling, or griefing will lead to disqualification",
        "No cheats, scripts, macros, or external software of any kind",
        "No external communication devices unless permitted by café (controlled Discord only)",
        "Players must handle café equipment responsibly; any damage will be charged"
      ]
    },
    {
      title: "Technical Rules",
      content: [
        "If a PC crashes in the first 3 rounds, match may be restarted once only",
        "After 3 rounds, only a tactical pause (max 2 minutes) is allowed",
        "All in-game settings must be adjusted before match start",
        "No restart will be given for player mistakes (wrong agent, wrong loadout, etc.)"
      ]
    },
    {
      title: "Equipment Rules",
      content: [
        "Café provides PC, monitor, mouse, keyboard, and headphones",
        "Players may bring personal peripherals but must set them up within reporting time",
        "Unauthorized USB devices are not allowed"
      ]
    },
    {
      title: "Substitution Rules",
      content: [
        "Substitutes can replace a player only before the match starts",
        "No mid-match substitution except for verified emergencies"
      ]
    },
    {
      title: "Prize Policy",
      content: [
        "Prize will be handed over only to the team captain",
        "Café will not get involved in internal prize-splitting disputes",
        "Prize Pool will be fixed based on number of registered teams and will be announced 24 hours before the tournament",
        "Special Note: The Prize Pool May Vary Depending Upon the No. of Teams Participating"
      ]
    },
    {
      title: "Fees & Refunds",
      content: [
        "Entry fee is non-refundable under any condition",
        "Refund will be issued only if the café cancels the tournament"
      ]
    },
    {
      title: "Disqualification Rules",
      content: [
        "Use of cheats, exploits, scripts, or macros",
        "Abusive behaviour toward staff or players",
        "Damaging café property",
        "Not reporting for the match on time",
        "Account sharing or bracket manipulation attempts"
      ]
    },
    {
      title: "Café Terms",
      content: [
        "Café is not responsible for players' personal belongings",
        "No outside food is allowed (café food will be available during matches)",
        "Any misconduct may lead to immediate removal from the venue",
        "CCTV footage may be checked for dispute resolution"
      ]
    },
    {
      title: "Consent & Agreement",
      content: [
        "By registering, players agree to all tournament rules",
        "All decisions by organizers are final",
        "Players consent to photos/videos being used for café social media",
        "Players agree to maintain discipline and fair play at all times"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-gaming bg-clip-text text-transparent">Upcoming</span> Events
          </h1>
          <p className="text-xl text-muted-foreground">
            Join our competitive tournaments and showcase your skills
          </p>
        </div>

        {/* Featured Tournament */}
        <Card className="mb-12 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 overflow-hidden hover-lift animate-scale-in">
          <div className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Trophy Icon */}
              <div className="flex justify-center md:justify-start">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 gaming-glow">
                  <Trophy className="w-10 h-10 md:w-12 md:h-12 text-primary-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Badges */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                  <span className="px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-bold shadow-lg">
                    FEATURED
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Coming Soon
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-gaming bg-clip-text text-transparent">
                  Valorant 5v5 Tournament
                </h2>

                {/* Info */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 mb-6">
                  <div className="flex items-center gap-2 text-foreground/80">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="font-medium">5v5 Teams</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/80">
                    <Award className="w-5 h-5 text-secondary" />
                    <span className="font-medium">Prize Pool TBA</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 text-base md:text-lg max-w-2xl mx-auto md:mx-0">
                  Join our premier Valorant tournament and compete for glory! Register your team now and battle it out for amazing prizes.
                </p>

                {/* CTA Button */}
                <a
                  href="https://docs.google.com/forms/d/1jZogExdkEBvLDv0zxmjtatx7FQ_NxE5hXaShyG_3a2k/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button size="lg" className="w-full md:w-auto shadow-glow-primary hover-lift text-base md:text-lg px-8 py-6">
                    Register Now
                    <ExternalLink className="ml-2 w-5 h-5" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </Card>

        {/* Rules & Terms */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Tournament Rules & Terms</h2>
          <Card className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {rules.map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold hover:text-primary">
                    {section.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 ml-4">
                      {section.content.map((rule, ruleIndex) => (
                        <li key={ruleIndex} className="text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Events;
