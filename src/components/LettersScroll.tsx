"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LettersScroll() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [popupImage, setPopupImage] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    const cards = trackRef.current.children.length;
    const cardWidth = 450; // increased card width
    const totalWidth = cards * (cardWidth + 30); // width + gap

    gsap.to(trackRef.current, {
      x: () => `-${totalWidth - window.innerWidth + 200}px`,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${totalWidth}`,
        scrub: 1.2,
        pin: true,
        anticipatePin: 1,
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const LETTERS = [
    "/letters/letter1.png",
    "/letters/letter2.png",
    "/letters/letter3.png",
    "/letters/letter4.png",
    "/letters/letter5.png",
  ];

  return (
    <>
      <section
        ref={containerRef}
        className="relative w-full h-[100vh] bg-base-200 flex items-center justify-center overflow-hidden"
      >
        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="flex gap-16 pl-[1000px]" // fixed: more left padding so first card is visible
          style={{ willChange: "transform" }}
        >
          {LETTERS.map((src, i) => (
            <div
              key={i}
              onClick={() => setPopupImage(src)}
              className="
                w-[450px] h-[280px] 
                shadow-2xl rounded-xl overflow-hidden 
                bg-[#fffaf3] border-2 border-[#e5dbc6] 
                cursor-pointer transform transition-all duration-300 
                hover:-translate-y-3 hover:rotate-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)]
              "
            >
              <img
                src={src}
                alt="letter"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Section Title */}
        <h2 className="absolute top-10 left-1/2 -translate-x-1/2 text-4xl font-bold tracking-wide text-primary">
          Letters For You
        </h2>
      </section>

      {/* ======================== POPUP ======================== */}
      {popupImage && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999]"
          onClick={() => setPopupImage(null)}
        >
          <div
            className="
              rounded-xl shadow-2xl bg-white p-4 max-w-[80%] max-h-[80%] 
              animate-[popIn_0.3s_ease]
            "
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={popupImage}
              className="max-h-[70vh] max-w-[70vw] object-contain rounded-lg"
            />
            <button
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg block mx-auto hover:bg-primary-focus transition"
              onClick={() => setPopupImage(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Popup Animation */}
      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
}
