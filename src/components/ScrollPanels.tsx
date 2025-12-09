import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * PixelPerfectScrapbook.tsx
 *
 * - Single page section that shows 3 "pages" side-by-side
 * - Each page is clipped by an SVG clipPath with jagged torn sides (so maroon gutters show)
 * - Top/bottom torn SVGs inside each page
 * - Framer-motion parallax: left/right move opposite scroll, middle moves with scroll
 *
 * Notes:
 * - Replace the image URLs and tweak the clipPath <path> d values for micro-adjustments.
 * - If you supply exact SVGs I'll drop them in exactly.
 */

const PageContent: React.FC<{ title?: string; text?: React.ReactNode; img?: string }> = ({ title, text, img }) => {
  return (
    <div className="w-full h-full flex flex-col items-center text-center px-8 py-8">
      <h2 className="text-[2.25rem] font-serif italic text-[#5b3730] mb-6">{title}</h2>
      <div className="max-w-[36rem] font-handwriting text-lg text-[#4a2c25] leading-relaxed">
        {text}
      </div>
      {img && (
        <div className="mt-6 w-full max-w-[540px] rounded-2xl overflow-hidden shadow-lg">
          <img src={img} alt={title} className="w-full h-56 object-cover" />
        </div>
      )}
    </div>
  );
};

const PixelPerfectScrapbook: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Track page scroll and map to y transforms
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });

  // parallax offsets tuned for a strong torn-scroll look
  const leftY = useTransform(scrollYProgress, [0, 1], ["0%", "-34%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], ["0%", "-34%"]);

  return (
    <section ref={wrapRef} className="relative w-full min-h-screen bg-[#f6e3e0] overflow-hidden">
      {/* maroon gutters behind pages */}
      <div className="absolute inset-0 bg-maroon pointer-events-none"></div>

      {/* container that holds 3 full-height pages placed horizontally */}
      <div className="relative w-full h-screen flex items-center justify-center">
        {/* big wrapper to hold pages side-by-side (they extend beyond viewport to create peeking pages) */}
        <div className="relative w-[220vw] h-[86vh] max-h-[920px] md:max-h-[980px] flex items-center justify-center mx-auto" style={{ transform: "translateX(-10vw)" }}>
          {/* We will place pages at 0%, 33%, 66% of this wide wrapper (absolute) so they overlap viewport edges */}
          
          {/* ---------- LEFT PAGE ---------- */}
          <motion.div style={{ y: leftY }} className="absolute left-[4vw] top-1/2 -translate-y-1/2 w-[36vw] min-w-[340px] h-[86vh]">
            {/* Each page uses an internal SVG clipPath to create torn left+right edges.
                The clipPath is defined in the <svg> below and applied to the page content via clipPath URL. */}
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="clip-left" clipPathUnits="objectBoundingBox">
                  {/* clipPath coordinates use objectBoundingBox (0-1). We use a polygon-ish path approximated via path with normalized coords.
                      If you prefer pixel accuracy, change clipPathUnits to userSpaceOnUse and use a viewBox sized to page. */}
                  <path d="M0.04,0 C0.09,0.05 0.13,0.02 0.19,0.06 C0.25,0.1 0.32,0.04 0.38,0.07 C0.44,0.1 0.49,0.03 0.55,0.06 C0.62,0.09 0.67,0.05 0.73,0.08 C0.79,0.11 0.85,0.04 0.92,0.08 C0.96,0.1 1,0.06 1,0.06 L1,1 L0,1 Z" />
                </clipPath>
                <clipPath id="clip-middle" clipPathUnits="objectBoundingBox">
                  <path d="M0.02,0 C0.08,0.06 0.16,0.02 0.22,0.07 C0.29,0.12 0.36,0.04 0.43,0.09 C0.5,0.14 0.57,0.06 0.64,0.11 C0.71,0.16 0.78,0.07 0.85,0.12 C0.92,0.17 0.98,0.06 1,0.06 L1,1 L0,1 Z" />
                </clipPath>
                <clipPath id="clip-right" clipPathUnits="objectBoundingBox">
                  <path d="M0,0 C0.06,0.04 0.12,0.01 0.19,0.05 C0.26,0.09 0.32,0.03 0.39,0.07 C0.46,0.11 0.52,0.04 0.59,0.08 C0.66,0.12 0.73,0.05 0.8,0.09 C0.87,0.13 0.94,0.06 1,0.07 L1,1 L0,1 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Page card: background pale paper with border and top/bottom torn svgs inside */}
            <div
              style={{ clipPath: "url(#clip-left)" }}
              className="w-full h-full bg-[#fdf1ec] border-4 border-[#3f2222] rounded-2xl shadow-2xl overflow-hidden relative"
            >
              {/* top torn piece inside page */}
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12">
                <path fill="#f6e3e0" d="M0,40 C80,80 200,20 320,50 C440,80 520,20 640,50 C760,80 880,20 1000,50 C1120,80 1240,20 1440,40 L1440,0 L0,0 Z" />
              </svg>

              {/* content */}
              <PageContent
                title="Miranda Newman"
                text={
                  <>
                    <p>I'm the creative mastermind behind some of the freshest and most innovative branding & design.</p>
                    <p className="mt-3">Based in LA — currently open for freelance projects.</p>
                  </>
                }
                img="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80"
              />

              {/* bottom torn */}
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12 absolute bottom-0 left-0">
                <path fill="#f6e3e0" d="M0,80 C120,40 240,100 360,60 C480,20 600,90 720,60 C840,30 960,90 1080,60 C1200,30 1320,90 1440,70 L1440,120 L0,120 Z" />
              </svg>
            </div>
          </motion.div>

          {/* ---------- MIDDLE PAGE ---------- */}
          <motion.div style={{ y: midY }} className="absolute left-[36vw] top-1/2 -translate-y-1/2 w-[40vw] min-w-[420px] h-[86vh]">
            <div
              style={{ clipPath: "url(#clip-middle)" }}
              className="w-full h-full bg-[#fdeee8] border-4 border-[#3f2222] rounded-2xl shadow-[0_22px_60px_rgba(0,0,0,0.12)] overflow-hidden relative"
            >
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12">
                <path fill="#f8efe9" d="M0,38 C120,80 260,12 380,46 C500,80 620,20 740,48 C860,76 980,18 1100,46 C1220,74 1340,22 1440,36 L1440,0 L0,0 Z" />
              </svg>

              <PageContent
                text={
                  <>
                    <p>I was born in New York City in 1995 where I studied and built a copywriting career. I was always passionate about graphic design. In 2018 I moved to California to pursue this calling.</p>
                    <p className="mt-4">Now I'm a full-time graphic designer helping brands with their image.</p>
                  </>
                }
                img="https://images.unsplash.com/photo-1603415526960-f7e0328aef41?auto=format&fit=crop&w=1600&q=80"
              />

              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12 absolute bottom-0 left-0">
                <path fill="#f8efe9" d="M0,80 C150,40 300,100 450,60 C600,20 750,90 900,60 C1050,30 1200,90 1350,70 C1400,60 1440,80 1440,80 L1440,120 L0,120 Z" />
              </svg>
            </div>
          </motion.div>

          {/* ---------- RIGHT PAGE ---------- */}
          <motion.div style={{ y: rightY }} className="absolute left-[72vw] top-1/2 -translate-y-1/2 w-[36vw] min-w-[340px] h-[86vh]">
            <div
              style={{ clipPath: "url(#clip-right)" }}
              className="w-full h-full bg-[#fdf1ec] border-4 border-[#3f2222] rounded-2xl shadow-2xl overflow-hidden relative"
            >
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12">
                <path fill="#f6e3e0" d="M0,40 C80,10 200,80 320,40 C440,0 520,60 640,30 C760,0 880,60 1000,30 C1120,0 1240,60 1440,40 L1440,0 L0,0 Z" />
              </svg>

              <PageContent
                title="Roses & Seasons"
                text={
                  <>
                    <p>Roses and seasons — art direction & branding.</p>
                    <p className="mt-3">Available for freelance projects. Let's collaborate.</p>
                  </>
                }
                img="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80"
              />

              <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-12 absolute bottom-0 left-0">
                <path fill="#f6e3e0" d="M0,80 C120,100 240,30 360,80 C480,130 600,80 720,110 C840,140 960,70 1080,120 C1200,170 1320,110 1440,90 L1440,120 L0,120 Z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* subtle bottom maroon band to match screenshot frame */}
      <div className="absolute left-0 right-0 bottom-0 h-12 bg-maroon pointer-events-none"></div>
    </section>
  );
};

export default PixelPerfectScrapbook;
