/* pages/index.tsx */
import { useState } from "react";
import GearVisualizer from "@/components/GearVisualizer";
import { CalculationDisplay } from "@/components/CalculationDisplay";
import { InfoCard } from "@/components/InfoCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Lock, Move } from "lucide-react";

const Index = () => {
  const [teeth, setTeeth] = useState(10);
  const [offsetFactor, setOffsetFactor] = useState(0.95); // offset as a factor (0.6 - 1.2)

  // Calculations
  const anglePerTooth = 360 / teeth;
  const halfAngle = anglePerTooth / 2;

  const halfAngleRad = (halfAngle * Math.PI) / 180;
  const anglePerToothRad = (anglePerTooth * Math.PI) / 180;

  const radius = Math.cos(halfAngleRad) / Math.sin(anglePerToothRad);

  const offset = Math.max(0.6, Math.min(1.2, offsetFactor));

  const handleTeethChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 3;
    if (value >= 3 && value <= 100) {
      setTeeth(value);
    }
  };

  const handleOffsetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0.95;
    setOffsetFactor(value);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-primary">Plane Crazy Gear Calculator</h1>
          <p className="text-muted-foreground mt-2">Made by Inimene</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Controls & Calculations */}
          <div className="space-y-6">
            {/* Input Control */}
            <div className="bg-card rounded-lg border border-border p-6">
              <Label htmlFor="teeth" className="text-lg font-semibold text-foreground">
                Number of Teeth
              </Label>
              <div className="flex items-center gap-4 mt-3">
                <Input
                  id="teeth"
                  type="number"
                  min="3"
                  max="100"
                  value={teeth}
                  onChange={handleTeethChange}
                  className="text-2xl font-bold text-primary h-14 bg-input border-primary/30 focus:border-primary"
                />
                <div className="text-3xl font-bold text-primary min-w-[80px]">
                  {teeth}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">Total teeth on the gear</p>
            </div>

            {/* Current Offset Input */}
            <div className="bg-card rounded-lg border border-border p-6">
              <Label htmlFor="currentOffset" className="text-lg font-semibold text-foreground">
                Current Offset (factor)
              </Label>
              <Input
                id="currentOffset"
                type="number"
                step="0.01"
                min="0.6"
                max="1.2"
                value={offsetFactor}
                onChange={handleOffsetChange}
                className="text-2xl font-bold text-accent h-14 bg-input border-accent/30 focus:border-accent mt-3"
                placeholder="0.95"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Visual offset factor (0.6 - compact, 1.0 = exact, 1.2 = slightly expanded)
              </p>
            </div>

            {/* Calculations */}
            <CalculationDisplay
              teeth={teeth}
              anglePerTooth={anglePerTooth}
              halfAngle={halfAngle}
              radius={radius}
              offset={offset}
            />

            {/* Info Cards */}
            <div className="grid gap-4">
              <InfoCard
                title="Compressors"
                description="Used to find the exact 'middle spot' of a gear so it spins perfectly without wobbling or misalignment. The calculated offset tells you how much to adjust."
                icon={Settings}
              />
              <InfoCard
                title="Angle Locks"
                description="Fix parts at a specific rotation angle, keeping gear teeth aligned during motion. Essential for maintaining synchronization between gears."
                icon={Lock}
              />
              <InfoCard
                title="Offset"
                description="The difference between the gear's current position and its ideal position. The app calculates how much to adjust using compressors to achieve perfect alignment."
                icon={Move}
              />
            </div>
          </div>

          {/* Right Column - Visualization */}
          <div className="space-y-4">
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-2xl font-semibold text-primary mb-4">Gear Visualization</h2>
              <p className="text-sm text-muted-foreground mb-6">
                2D representation with teeth shown as small dots around a center square
              </p>
              <div className="aspect-square">
                <GearVisualizer teeth={teeth} radius={radius} offset={offset} />
              </div>

              {/* Legend */}
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[hsl(var(--gear-tooth))]"></div>
                  <span className="text-muted-foreground">Gear teeth (blue dots)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#a855f7]"></div>
                  <span className="text-muted-foreground">First tooth (purple highlight)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#ef4444]"></div>
                  <span className="text-muted-foreground">Center square</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://www.youtube.com/@6tel0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>YouTube</span>
            </a>
            <a
              href="https://www.roblox.com/users/437237484/profile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.926 23.998L0.002 18.592L5.075 0.002L23.999 5.408z M9.993 13.667l3.655 1.094l1.095-3.654l-3.654-1.095z"/>
              </svg>
              <span>Roblox</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
