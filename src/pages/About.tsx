import { MapPin, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="bg-gradient-gaming bg-clip-text text-transparent">Velocity</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your premier destination for competitive gaming and community engagement in Pune
          </p>
        </div>

        {/* Location Card */}
        <Card className="p-8 mb-12 border-2 border-primary/20 hover:border-primary/50 transition-colors">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Our Location</h2>
              <p className="text-lg text-muted-foreground">
                3rd Floor, Mandot Tower<br />
                Opposite Shanti Nagar Society<br />
                Kondhwa, Pune
              </p>
            </div>
          </div>
          <div className="aspect-video rounded-lg overflow-hidden bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.6!2d73.9!3d18.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI4JzQ4LjAiTiA3M8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Velocity Gaming Cafe Location"
            />
          </div>
        </Card>

        {/* Founders Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Founded By</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 text-center border-2 border-secondary/20 hover:border-secondary/50 transition-all hover:shadow-glow-secondary">
              <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-12 h-12 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Dev Jain</h3>
              <p className="text-muted-foreground">Co-Founder</p>
            </Card>

            <Card className="p-8 text-center border-2 border-accent/20 hover:border-accent/50 transition-all hover:shadow-glow-accent">
              <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-12 h-12 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Rakshit Bhansali</h3>
              <p className="text-muted-foreground">Co-Founder</p>
            </Card>
          </div>
        </div>

        {/* Hours */}
        <Card className="p-8 text-center border-2 border-primary/20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold">Opening Hours</h2>
          </div>
          <p className="text-xl text-muted-foreground">
            Open Daily • 10:00 AM - 12:00 AM
          </p>
        </Card>
      </div>
    </div>
  );
};

export default About;
