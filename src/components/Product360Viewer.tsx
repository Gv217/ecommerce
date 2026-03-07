import { useState, useRef, useCallback } from "react";
import { RotateCw } from "lucide-react";

interface Product360ViewerProps {
  frames: string[];
  productName: string;
}

const angleLabels = ["Front", "¾ Right", "Side", "Back", "¾ Left"];

const Product360Viewer = ({ frames, productName }: Product360ViewerProps) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const lastFrame = useRef(0);
  const totalFrames = frames.length;

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    lastFrame.current = currentFrame;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [currentFrame]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX.current;
    const sensitivity = 80; // pixels per frame
    const frameDelta = Math.round(delta / sensitivity);
    const newFrame = ((lastFrame.current + frameDelta) % totalFrames + totalFrames) % totalFrames;
    setCurrentFrame(newFrame);
  }, [isDragging, totalFrames]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  if (frames.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p>No 360° images available</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {frames.map((frame, i) => (
          <img
            key={i}
            src={frame}
            alt={`${productName} - ${angleLabels[i] || `Angle ${i + 1}`}`}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 ${
              i === currentFrame ? "opacity-100" : "opacity-0"
            }`}
            draggable={false}
          />
        ))}
      </div>

      {/* Frame indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-background/70 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
        <RotateCw className="w-3.5 h-3.5 text-primary" />
        <div className="flex gap-1.5">
          {frames.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentFrame(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentFrame
                  ? "bg-primary scale-125"
                  : "bg-muted-foreground/40 hover:bg-muted-foreground/70"
              }`}
              title={angleLabels[i] || `Angle ${i + 1}`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground ml-1">
          {angleLabels[currentFrame] || `${currentFrame + 1}/${totalFrames}`}
        </span>
      </div>

      {/* Drag hint */}
      {!isDragging && (
        <div className="absolute top-4 right-4 text-xs text-muted-foreground bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border">
          Drag to rotate 360°
        </div>
      )}
    </div>
  );
};

export default Product360Viewer;
