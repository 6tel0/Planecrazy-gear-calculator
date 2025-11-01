// components/GearVisualizer.tsx
import { useEffect, useRef } from "react";

interface GearVisualizerProps {
  teeth: number;
  radius: number; // geometry result (unitless)
  offset: number; // offset factor (0.6 - 1.2)
}

export const GearVisualizer = ({ teeth, radius, offset }: GearVisualizerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Safety for radius coming from geometry
    const safeRadius = Number.isFinite(radius) && radius > 0 ? radius : 1;

    // Visual scaling: how many pixels per unit of radius
    const baseScale = 40; // tweak this to change visual size without changing layout
    const gearRadiusPx = Math.max(24, safeRadius * baseScale);

    // Treat offset as a scaling factor and clamp it
    const offsetFactor = Math.max(0.6, Math.min(1.2, offset));
    const adjustedRadius = gearRadiusPx * offsetFactor;

    // Tooth and center sizing based on pixel radius
    const toothRadius = Math.max(3, Math.min(10, Math.floor(gearRadiusPx / 12)));
    const centerSize = Math.max(8, Math.min(32, Math.floor(gearRadiusPx / 5)));

    // Clear canvas with dark background
    ctx.fillStyle = "#1a1f2e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw reference circle showing ideal gear position (scaled)
    ctx.strokeStyle = "#00d4ff33";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(centerX, centerY, gearRadiusPx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Calculate angle per tooth
    const teethCount = Math.max(3, Math.floor(teeth));
    const anglePerTooth = (2 * Math.PI) / teethCount;

    // Draw teeth as dots around adjustedRadius
    for (let i = 0; i < teethCount; i++) {
      const angle = i * anglePerTooth - Math.PI / 2; // start from top
      const x = centerX + Math.cos(angle) * adjustedRadius;
      const y = centerY + Math.sin(angle) * adjustedRadius;

      ctx.fillStyle = i === 0 ? "#a855f7" : "#00d4ff";
      ctx.beginPath();
      ctx.arc(x, y, toothRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw center square
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(
      centerX - centerSize / 2,
      centerY - centerSize / 2,
      centerSize,
      centerSize
    );

    // Debug / value display (kept subtle)
    ctx.fillStyle = "#a855f7";
    ctx.font = "14px monospace";
    ctx.fillText(`AdjRadius: ${adjustedRadius.toFixed(1)}px`, 10, 26);
    ctx.fillText(`Offset: ${offsetFactor.toFixed(3)}`, 10, 46);

  }, [teeth, radius, offset]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#1a1f2e] rounded-lg border border-border p-4">
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        className="max-w-full h-auto"
      />
    </div>
  );
};

export default GearVisualizer;
