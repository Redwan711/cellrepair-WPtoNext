"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TOTAL_FRAMES = 120;
const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 720;

const getFramePath = (index) =>
  `/hero-frames/frame_${(index + 1).toString().padStart(4, "0")}.webp`;

export default function HeroScrollSequence() {
  const sectionRef = useRef(null);
  const frameAreaRef = useRef(null);
  const canvasRef = useRef(null);
  const [frameLoadFailed, setFrameLoadFailed] = useState(false);

  useEffect(() => {
    const frameArea = frameAreaRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!frameArea || !canvas || !context) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const frames = new Array(TOTAL_FRAMES).fill(null);
    const images = [];
    let frameIndex = 0;
    let started = false;
    let disposed = false;
    let observer;
    let animationContext;

    const drawFrame = (index) => {
      const image = frames[index];
      if (!image || !image.complete || image.naturalWidth === 0) return;

      context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      context.drawImage(image, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    };

    const startSequence = () => {
      if (started || disposed) return;
      started = true;

      animationContext = gsap.context(() => {
        ScrollTrigger.create({
          trigger: frameArea,
          start: "top 85%",
          end: "bottom 25%",
          scrub: 0.6,
          onUpdate: (trigger) => {
            const nextFrame = Math.min(
              TOTAL_FRAMES - 1,
              Math.floor(trigger.progress * (TOTAL_FRAMES - 1)),
            );

            if (nextFrame !== frameIndex) {
              frameIndex = nextFrame;
              drawFrame(frameIndex);
            }
          },
        });
      }, sectionRef);

      for (let index = 0; index < TOTAL_FRAMES; index += 1) {
        const image = new window.Image();
        images.push(image);
        image.decoding = "async";
        image.fetchPriority = index === 0 ? "high" : "low";
        image.onload = () => {
          if (disposed) return;
          frames[index] = image;
          if (index === frameIndex) drawFrame(index);
        };
        image.onerror = () => {
          if (!disposed) setFrameLoadFailed(true);
        };
        image.src = getFramePath(index);
      }
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startSequence();
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(frameArea);

    return () => {
      disposed = true;
      observer?.disconnect();
      animationContext?.revert();
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      <div
        ref={frameAreaRef}
        role="img"
        aria-label="Scroll-driven view of a technician repairing a smartphone"
        className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 shadow-[0_24px_65px_rgba(24,24,27,0.16)] sm:rounded-3xl"
      >
        <Image
          src="/about/technician-bench.jpg"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 90vw"
          aria-hidden="true"
          className="object-cover"
        />
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
          {frameLoadFailed && (
            <p
              role="status"
              className="max-w-48 rounded-xl bg-black/70 px-3 py-2 text-[11px] leading-4 text-white/90 backdrop-blur"
            >
              The motion preview could not fully load. A still image remains
              available.
            </p>
          )}
          <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-white shadow-lg backdrop-blur-md motion-reduce:hidden">
            Scroll to explore
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
