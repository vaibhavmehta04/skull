// TimelineHorizontalGSAP.tsx
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Option 1: GSAP pinned vertical -> horizontal timeline.
 * Style 1 (Modern Soft Eros). Features: A,B,D,E,F,G,H,I
 *
 * Drop into Next.js (client component). Replace image paths as needed.
 */

const CARD_COUNT = 10;
const CARD_WIDTH = 320; // px
const GAP = 64; // px between cards

const cards = Array.from({ length: CARD_COUNT }).map((_, i) => ({
  id: `card-${i + 1}`,
  title:
    i % 2 === 0
      ? ["First Hello", "Our Trip", "That Night", "The Date", "Anniversary"][
          (i / 2) | 0
        ]
      : ["First Photo", "Late Coffee", "Road Trip", "Movie Night", "Picnic"][
          ((i - 1) / 2) | 0
        ],
  desc: `A sweet memory — note #${i + 1}`,
  img: `/images/placeholder-${(i % 3) + 1}.jpg`,
}));

export default function TimelineHorizontalGSAP(): JSX.Element {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathsRef = useRef<SVGPathElement[]>([]);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current || !scrollerRef.current) return;

    const ctx = gsap.context(() => {
      // compute timeline width & horizontal distance to move
      const timelineWidth =
        cards.length * CARD_WIDTH + (cards.length - 1) * GAP + 300; // extra padding
      const viewportWidth = Math.max(window.innerWidth, 900);
      const horizontalDistance = Math.max(0, timelineWidth - viewportWidth + 120);

      // build SVG paths function (safe, uses current DOM)
      function buildPaths() {
        const svg = svgRef.current;
        const scroller = scrollerRef.current;
        if (!svg || !scroller) {
          pathsRef.current = [];
          return;
        }

        // clear existing paths
        while (svg.firstChild) svg.removeChild(svg.firstChild);
        pathsRef.current = [];

        // compute centers relative to scroller container
        const containerRect = scroller.getBoundingClientRect();
        const centers = cardsRef.current.map((el) => {
          if (!el) return { x: 0, y: 0 };
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - containerRect.left,
            y: r.top + r.height / 2 - containerRect.top,
          };
        });

        for (let i = 0; i < centers.length - 1; i++) {
          const a = centers[i];
          const b = centers[i + 1];

          // subtle curve control points
          const dx = (b.x - a.x) * 0.45;
          const cp1x = a.x + dx;
          const cp1y = a.y - 30;
          const cp2x = b.x - dx;
          const cp2y = b.y - 30;
          const d = `M ${a.x},${a.y} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${b.x},${b.y}`;

          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", d);
          path.setAttribute("stroke", "#BFA39A");
          path.setAttribute("stroke-width", "2.6");
          path.setAttribute("fill", "none");
          path.setAttribute("stroke-linecap", "round");
          path.style.opacity = "0.95";

          svg.appendChild(path);
          pathsRef.current.push(path);
        }
      }

      // initial build
      buildPaths();

      // main timeline: pin wrapper and animate scroller x
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: () => `+=${Math.max(window.innerWidth * 1.6, timelineWidth)}`,
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // background gradient sweep (H)
      mainTl.to(
        bgLayerRef.current,
        {
          background:
            "linear-gradient(120deg, #f7ece6 0%, #f2d9d0 30%, #edd7cf 60%, #e5cfc6 100%)",
          ease: "none",
        },
        0
      );

      // parallax layers (D)
      const parallaxEls = gsap.utils.toArray(".parallax-layer") as HTMLElement[];
      parallaxEls.forEach((el, idx) => {
        const speed = 0.12 + idx * 0.06;
        mainTl.to(
          el,
          {
            x: () => `-${horizontalDistance * speed}`,
            ease: "none",
          },
          0
        );
      });

      // Pop-in stagger of cards (A) — play quickly at start of timeline
      const popTl = gsap.timeline();
      popTl.fromTo(
        cardsRef.current.filter(Boolean),
        {
          autoAlpha: 0,
          y: 40,
          scale: 0.82,
          rotation: () => (Math.random() - 0.5) * 6,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          stagger: { each: 0.04 },
          ease: "back.out(1.1)",
          duration: 0.6,
        }
      );

      mainTl.add(popTl, 0.02);

      // scroller horizontal movement
      mainTl.to(
        scrollerRef.current,
        {
          x: () => `-${horizontalDistance}px`,
          ease: "power3.inOut",
        },
        0.02
      );

      // After scroller built, animate paths drawing (B)
      // Rebuild paths on refresh to ensure positions are correct
      ScrollTrigger.addEventListener("refreshInit", () => {
        buildPaths();
      });

      // animate each path's strokeDashoffset tied to scroll
      const animatePaths = () => {
        pathsRef.current.forEach((path, idx) => {
          if (!path) return;
          const len = path.getTotalLength();
          path.style.strokeDasharray = `${len}`;
          path.style.strokeDashoffset = `${len}`;

          gsap.to(path.style, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: () => `top top+=${(idx / Math.max(1, pathsRef.current.length)) * 80}`,
              end: () => `+=${Math.max(window.innerWidth * 1.6, timelineWidth)}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });
      };

      animatePaths();

      // Node activation when centered (F)
      cardsRef.current.forEach((cardEl) => {
        if (!cardEl) return;
        ScrollTrigger.create({
          trigger: cardEl,
          start: "center center",
          end: "center center",
          onEnter: () => {
            gsap.to(cardEl, {
              scale: 1.045,
              boxShadow: "0 30px 60px rgba(174,128,119,0.22)",
              duration: 0.28,
              ease: "power2.out",
            });
            gsap.to(cardEl, {
              outline: "6px solid rgba(233,198,179,0.06)",
              duration: 0.28,
              ease: "power2.out",
            });
          },
          onLeaveBack: () => {
            gsap.to(cardEl, {
              scale: 1,
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              duration: 0.28,
              ease: "power2.out",
            });
            gsap.to(cardEl, { outline: "0px solid rgba(0,0,0,0)", duration: 0.28 });
          },
          once: false,
        });
      });

      // Hover tilt + lift (G)
      cardsRef.current.forEach((cardEl) => {
        if (!cardEl) return;
        const handleMove = (e: MouseEvent) => {
          const rect = cardEl.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rotateY = (px - 0.5) * 10;
          const rotateX = -(py - 0.5) * 6;
          gsap.to(cardEl, {
            rotateY,
            rotateX,
            y: -6,
            scale: 1.01,
            transformPerspective: 800,
            duration: 0.25,
            ease: "power2.out",
          });
        };
        const handleLeave = () => {
          gsap.to(cardEl, {
            rotateY: 0,
            rotateX: 0,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
          });
        };
        cardEl.addEventListener("mousemove", handleMove);
        cardEl.addEventListener("mouseleave", handleLeave);
      });

      // Particles floating (E) — subtle looping motion
      if (particlesRef.current) {
        const particleEls = Array.from(particlesRef.current.children) as HTMLElement[];
        particleEls.forEach((p) => {
          const delay = Math.random() * 2;
          const xMove = 40 + Math.random() * 120;
          const yMove = 16 + Math.random() * 60;
          gsap.to(p, {
            x: `+=${(Math.random() > 0.5 ? 1 : -1) * xMove}`,
            y: `+=${(Math.random() > 0.5 ? 1 : -1) * yMove}`,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            duration: 3 + Math.random() * 3,
            delay,
          });
        });
      }

      ScrollTrigger.refresh();

      // cleanup on unmount
      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
        mainTl.kill();
      };
    }, wrapperRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // helper ref setter (avoids returning a value)
  const setCardRef = (el: HTMLDivElement | null, i: number) => {
    cardsRef.current[i] = el;
  };

  const totalWidth = cards.length * CARD_WIDTH + (cards.length - 1) * GAP + 400;

  return (
    <div ref={wrapperRef} className="w-full min-h-screen bg-[#F9F4F2] relative overflow-hidden">
      {/* Background gradient layer (H) */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 -z-30 transition-all duration-400"
        style={{ background: "linear-gradient(180deg,#FFF7F4,#F6E9E5)" }}
      />

      {/* Parallax decorative layers (D) */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div
          className="parallax-layer absolute w-[120%] h-[120%] left-[-10%] top-[-10%] opacity-30"
          style={{ background: "radial-gradient(circle at 20% 30%, rgba(233,198,179,0.12), transparent 12%)" }}
        />
        <div
          className="parallax-layer absolute w-[110%] h-[110%] left-[-5%] top-[-5%] opacity-25"
          style={{ background: "radial-gradient(circle at 70% 60%, rgba(196,150,142,0.08), transparent 12%)" }}
        />
      </div>

      {/* Particles (E) */}
      <div ref={particlesRef} className="absolute inset-0 -z-10 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => {
          const left = Math.round(Math.random() * 100);
          const top = Math.round(Math.random() * 100);
          const size = 6 + Math.round(Math.random() * 14);
          const opacity = 0.06 + Math.random() * 0.12;
          return (
            <div
              key={`p-${i}`}
              style={{
                position: "absolute",
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                borderRadius: "50%",
                background: "rgba(190,150,140,0.9)",
                opacity,
                filter: "blur(0.6px)",
                transform: "translate3d(0,0,0)",
              }}
            />
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-center font-serif text-4xl md:text-5xl mb-3">Our Timeline</h2>
        <p className="text-center text-gray-600 mb-8">Scroll to travel through our memories — cinematic and gentle.</p>

        <div className="relative bg-[#FBF6F4] rounded-xl shadow-xl overflow-visible" style={{ height: "460px" }}>
          {/* SVG for connecting curves */}
          <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ position: "absolute", left: 0, top: 0 }} />

          {/* scroller container (wide) */}
          <div
            ref={scrollerRef}
            className="relative flex items-center"
            style={{
              width: totalWidth,
              padding: "64px 160px",
              height: "460px",
              willChange: "transform",
            }}
          >
            {/* left spacer */}
            <div style={{ width: 40 }} />

            {cards.map((c, i) => (
              <div
                key={c.id}
                ref={(el) => setCardRef(el, i)}
                className="relative bg-white rounded-2xl flex-shrink-0 flex flex-col items-center p-6"
                style={{
                  width: CARD_WIDTH,
                  marginRight: GAP,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* oval image */}
                <div
                  style={{
                    width: 140,
                    height: 190,
                    borderRadius: "78px / 100px",
                    overflow: "hidden",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
                    border: "6px solid #F4E6E2",
                    marginTop: -40,
                    background: "#eee",
                  }}
                >
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                </div>

                <h3 className="mt-6 text-xl font-medium font-serif text-[#7A4F49] text-center">{c.title}</h3>
                <p className="mt-2 text-sm text-gray-600 text-center px-3">{c.desc}</p>
              </div>
            ))}

            {/* right spacer */}
            <div style={{ width: 40 }} />
          </div>
        </div>

        <div className="text-center mt-6 text-sm text-gray-500">Tip: scroll down/up to move across the timeline horizontally.</div>
      </div>
    </div>
  );
}
