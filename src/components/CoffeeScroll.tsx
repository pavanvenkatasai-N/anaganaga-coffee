"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

const FRAME_COUNT = 192;

const currentFrame = (index: number) =>
  `/frames/coffee-frame-${(index + 1).toString().padStart(3, "0")}.jpg`;

export default function CoffeeScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  // Use global page scroll instead of a conditional element ref to avoid hydration errors
  const { scrollYProgress } = useScroll();

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
      };
      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, []);

  // Frame math
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    if (loadedCount < FRAME_COUNT || !canvasRef.current || images.length === 0) return;

    let animationFrameId: number;
    let lastRenderedFrame = -1;

    const render = () => {
      const current = Math.round(frameIndex.get());
      if (current !== lastRenderedFrame) {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            const img = images[current];
            if (!img) return;
            const canvasWidth = window.innerWidth;
            const canvasHeight = window.innerHeight;

            // Set actual size in memory
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;

            // object-fit: cover math
            const imgRatio = img.width / img.height;
            const canvasRatio = canvasWidth / canvasHeight;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
              drawWidth = canvasWidth;
              drawHeight = canvasWidth / imgRatio;
              offsetX = 0;
              offsetY = (canvasHeight - drawHeight) / 2;
            } else {
              drawHeight = canvasHeight;
              drawWidth = canvasHeight * imgRatio;
              offsetY = 0;
              offsetX = (canvasWidth - drawWidth) / 2;
            }

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            lastRenderedFrame = current;
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [loadedCount, images, frameIndex]);

  if (loadedCount < FRAME_COUNT) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-coffee text-cream">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-caramel border-t-transparent"></div>
        <p className="mt-4 font-body text-sm tracking-widest text-caramel/80">
          PREPARING THE PERFECT POUR... {Math.round((loadedCount / FRAME_COUNT) * 100)}%
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[500vh] bg-coffee">
      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />
        {/* Shadow overlays for elegant contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Scrollytelling Content Overlays */}
      {/* Container must be absolute spanning the entire height to allow sticky sections to scroll naturally */}
      <div className="absolute inset-0 z-10 w-full">
        {/* 0% Scroll — Hero */}
        <Section 
          progress={scrollYProgress} 
          inputRange={[0, 0.15, 0.2]} 
          opacityRange={[1, 1, 0]} 
          yRange={[0, 0, -50]}
        > 
          <div className="flex h-screen items-center justify-center text-center">
            <div className="px-6">
              <h1 className="font-heading text-5xl font-light tracking-[0.2em] text-cream md:text-7xl lg:text-8xl">
                ANAGANAGA COFFEE KATHALU
              </h1>
              <p className="mt-6 font-body text-sm uppercase tracking-[0.3em] text-caramel">
                kuchivaripalli
              </p>
            </div>
          </div>
        </Section>

        {/* 40% Scroll — Coffee Experience */}
        <Section 
          progress={scrollYProgress} 
          inputRange={[0.25, 0.3, 0.5, 0.55]} 
          opacityRange={[0, 1, 1, 0]} 
          yRange={[50, 0, 0, -50]}
        >
          <div className="mx-auto flex h-screen w-full max-w-7xl items-center justify-start px-8 md:px-24 text-left">
            <div className="max-w-xl">
              <h2 className="font-heading text-4xl font-light tracking-widest text-cream md:text-6xl">
                FROM BEAN TO BREW
              </h2>
              <div className="mt-8 flex flex-col items-start space-y-4 font-body text-lg font-light tracking-wider text-cream/90">
                <p>Single-origin beans</p>
                <div className="h-[1px] w-12 bg-caramel/50" />
                <p>Slow roasted perfection</p>
                <div className="h-[1px] w-12 bg-caramel/50" />
                <p>Handcrafted with passion</p>
              </div>
            </div>
          </div>
        </Section>

        {/* 75% Scroll — Aroma Moment */}
        <Section 
          progress={scrollYProgress} 
          inputRange={[0.6, 0.65, 0.85, 0.9]} 
          opacityRange={[0, 1, 1, 0]} 
          yRange={[50, 0, 0, -50]}
        >
          <div className="mx-auto flex h-screen w-full max-w-7xl items-center justify-end px-8 text-right md:px-24">
            <div className="max-w-xl flex flex-col items-end">
              <h2 className="font-heading text-4xl font-light tracking-widest text-cream md:text-6xl">
                THE PERFECT POUR
              </h2>
              <div className="mt-8 flex flex-col items-end space-y-4 font-body text-lg font-light tracking-wider text-cream/90">
                <p>Rich aroma</p>
                <div className="h-[1px] w-12 bg-caramel/50" />
                <p>Velvety texture</p>
                <div className="h-[1px] w-12 bg-caramel/50" />
                <p>Unforgettable flavor</p>
              </div>
            </div>
          </div>
        </Section>

        {/* 90% Scroll — Final Impact */}
        <Section 
          progress={scrollYProgress} 
          inputRange={[0.85, 0.9, 1]} 
          opacityRange={[0, 1, 1]} 
          yRange={[50, 0, 0]}
        >
          <div className="relative z-20 flex h-screen w-full flex-col items-center justify-end pb-32 text-center">
            <div className="flex flex-col items-center px-6">
              <h2 className="font-heading text-4xl font-light tracking-widest text-cream md:text-6xl">
                TAKE YOUR FIRST SIP
              </h2>
              <div className="mt-12 flex flex-col gap-6 sm:flex-row">
                <button className="border border-caramel bg-caramel px-8 py-4 font-body text-sm tracking-widest text-coffee transition-all hover:bg-caramel/90">
                  VISIT OUR CAFÉ
                </button>
                <button className="border border-cream/50 bg-transparent px-8 py-4 font-body text-sm tracking-widest text-cream transition-all hover:border-cream hover:bg-cream/10">
                  ORDER ONLINE
                </button>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  children,
  progress,
  inputRange,
  opacityRange,
  yRange,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  inputRange: number[];
  opacityRange: number[];
  yRange: number[];
}) {
  const opacity = useTransform(progress, inputRange, opacityRange);
  const y = useTransform(progress, inputRange, yRange);

  return (
    <motion.div
      style={{ opacity, y }}
      className="sticky top-0 flex h-screen w-full items-center justify-center pointer-events-none [&_button]:pointer-events-auto"
    >
      <div className="w-full h-full">{children}</div>
    </motion.div>
  );
}
