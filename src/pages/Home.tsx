import { Button } from "@/components/ui/button";
import { ArrowRight, Gamepad2, Users, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/velocity-logo.png";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(355_78%_56%_/_0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(192_100%_42%_/_0.1),transparent_50%)]" />
        
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <img 
              src={logo} 
              alt="Velocity Gaming Cafe" 
              className="w-64 md:w-96 mx-auto mb-8 drop-shadow-[0_0_30px_rgba(230,57,70,0.5)]"
            />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-gaming bg-clip-text text-transparent">
              Ultimate Gaming Experience
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Premium Gaming PCs • Competitive Tournaments • Vibrant Community
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="w-full sm:w-auto shadow-glow-primary">
                  Book Your Session
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/events">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-glow-secondary">
                  View Tournaments
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-primary">Velocity</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-background border border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:shadow-glow-primary transition-all">
                <Gamepad2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Hardware</h3>
              <p className="text-muted-foreground">
                20 high-performance gaming PCs with top-tier specs including RTX 5060Ti, 240Hz monitors, and AMD Ryzen processors.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-background border border-border hover:border-secondary transition-all duration-300 hover:shadow-glow-secondary group">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:shadow-glow-secondary transition-all">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community Hub</h3>
              <p className="text-muted-foreground">
                Join our thriving gaming community with regular tournaments, events, and opportunities to connect with fellow gamers.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-background border border-border hover:border-accent transition-all duration-300 hover:shadow-glow-accent group">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:shadow-glow-accent transition-all">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Prime Location</h3>
              <p className="text-muted-foreground">
                Conveniently located at Mandot Tower, Kondhwa, Pune. Easy to reach with ample parking space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="rounded-2xl bg-gradient-gaming p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-background">
              Ready to Level Up?
            </h2>
            <p className="text-xl text-background/90 mb-8 max-w-2xl mx-auto">
              Experience gaming like never before at Velocity Gaming Cafe
            </p>
            <Link to="/about">
              <Button size="lg" variant="secondary" className="shadow-2xl">
                Visit Us Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
