import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppButton = () => {
  const phoneNumber = "919579940989";
  const message = "Hi! I'd like to know more about Velocity Gaming Cafe.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 animate-bounce"
    >
      <Button
        size="lg"
        className="rounded-full w-16 h-16 shadow-glow-accent bg-accent hover:bg-accent/90 text-accent-foreground p-0"
      >
        <MessageCircle className="w-8 h-8" />
      </Button>
    </a>
  );
};

export default WhatsAppButton;
