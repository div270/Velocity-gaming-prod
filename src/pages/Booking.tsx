import { Card } from "@/components/ui/card";
import { Calendar, Clock, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Booking = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            PC <span className="bg-gradient-gaming bg-clip-text text-transparent">Booking</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Reserve your gaming station in advance
          </p>
        </div>

        {/* Coming Soon Card */}
        <Card className="p-12 text-center border-2 border-accent/30 bg-gradient-to-br from-accent/5 to-secondary/5">
          <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 shadow-glow-accent">
            <Calendar className="w-12 h-12 text-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Coming Soon!</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our online booking system is under development. Soon you'll be able to book your gaming sessions with just a few clicks.
          </p>

          <Alert className="border-primary/20 bg-primary/5 max-w-md mx-auto">
            <AlertCircle className="h-4 w-4 text-primary" />
            <AlertDescription className="text-left">
              <strong className="text-primary">Want to book now?</strong>
              <br />
              Contact us via WhatsApp or visit us directly at our location to reserve your spot!
            </AlertDescription>
          </Alert>
        </Card>

        {/* Features Preview */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">20 Gaming Stations</h3>
                <p className="text-muted-foreground">
                  Choose from 10 ultra high-end and 10 high-end gaming PCs
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-secondary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Flexible Hours</h3>
                <p className="text-muted-foreground">
                  Book hourly slots from 10 AM to 12 AM daily
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Booking;
