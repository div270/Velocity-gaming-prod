import { Card } from "@/components/ui/card";
import { Monitor, Cpu, HardDrive, Zap } from "lucide-react";

const PCSpecs = () => {
  const ultraHighEnd = {
    title: "Ultra High-End Gaming PCs",
    count: 10,
    icon: Zap,
    color: "primary",
    specs: [
      { icon: Monitor, label: "Display", value: "240Hz Monitor" },
      { icon: HardDrive, label: "GPU", value: "RTX 5060Ti 16GB" },
      { icon: Cpu, label: "Processor", value: "AMD Ryzen 7 7800X3D" },
      { icon: HardDrive, label: "RAM", value: "32GB DDR5" },
    ]
  };

  const highEnd = {
    title: "High-End Gaming PCs",
    count: 10,
    icon: Monitor,
    color: "secondary",
    specs: [
      { icon: Monitor, label: "Display", value: "180Hz Monitor" },
      { icon: HardDrive, label: "GPU", value: "RTX 5060 8GB" },
      { icon: Cpu, label: "Processor", value: "AMD Ryzen 5" },
      { icon: HardDrive, label: "RAM", value: "32GB DDR5" },
    ]
  };

  const renderPCCard = (config: typeof ultraHighEnd) => {
    const Icon = config.icon;
    const isUltra = config.color === "primary";

    return (
      <Card className={`p-8 border-2 ${isUltra ? 'border-primary/30 hover:border-primary/50 hover:shadow-glow-primary' : 'border-secondary/30 hover:border-secondary/50 hover:shadow-glow-secondary'} transition-all duration-300`}>
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 rounded-full ${isUltra ? 'bg-primary/10' : 'bg-secondary/10'} flex items-center justify-center`}>
            <Icon className={`w-8 h-8 ${isUltra ? 'text-primary' : 'text-secondary'}`} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{config.title}</h2>
            <p className="text-muted-foreground">{config.count} Gaming Stations</p>
          </div>
        </div>

        <div className="space-y-4">
          {config.specs.map((spec, index) => {
            const SpecIcon = spec.icon;
            return (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
                <div className="flex items-center gap-3">
                  <SpecIcon className={`w-5 h-5 ${isUltra ? 'text-primary' : 'text-secondary'}`} />
                  <span className="text-muted-foreground">{spec.label}</span>
                </div>
                <span className="font-semibold">{spec.value}</span>
              </div>
            );
          })}
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Gaming <span className="bg-gradient-gaming bg-clip-text text-transparent">Hardware</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience gaming at its finest with our cutting-edge hardware setup. 20 premium gaming stations ready for you.
          </p>
        </div>

        {/* PC Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {renderPCCard(ultraHighEnd)}
          {renderPCCard(highEnd)}
        </div>

        {/* Additional Features */}
        <Card className="p-8 bg-gradient-to-br from-accent/5 to-primary/5 border-2 border-accent/20">
          <h3 className="text-2xl font-bold mb-6 text-center">Premium Gaming Experience</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">High Refresh Rate</h4>
              <p className="text-sm text-muted-foreground">Smooth gameplay with 180Hz & 240Hz displays</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <Cpu className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">Latest Hardware</h4>
              <p className="text-sm text-muted-foreground">RTX 5000 series GPUs & AMD Ryzen processors</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <Monitor className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">Pro Gaming Peripherals</h4>
              <p className="text-sm text-muted-foreground">Premium gaming mice, keyboards & headsets</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PCSpecs;
