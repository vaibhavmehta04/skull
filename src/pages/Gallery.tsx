

// "use client";

// import React, { useEffect, useRef, useState } from "react";

// /**
//  * Gallery page with intro arch -> zoom -> single-image-per-scroll gallery
//  *
//  * Notes:
//  * - Replace `/video/v1.mp4` with your actual video when ready.
//  * - Replace GALLERY_IMAGES entries with your own `/images/...` paths.
//  * - Audio is persistent and starts on any click (except Enter button click).
//  */

// const GALLERY_IMAGES = [
//   "/images/door.jpg",
//   "/images/hand.jpg",
//   "/images/back.jpg",
//   "/images/door.jpg",
//   // add more...
// ];

// export default function GalleryIntro() {
//   // intro stagger steps
//   const [step, setStep] = useState(0); // 1: subtitle, 2: title, 3: button
//   const [entered, setEntered] = useState(false); // whether user clicked Enter
//   const [showGallery, setShowGallery] = useState(false); // when gallery should be visible (after zoom)
//   const [archExpanding, setArchExpanding] = useState(false); // for clone arch zoom animation
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const archRef = useRef<HTMLDivElement | null>(null);

//   // Gallery state
//   const [index, setIndex] = useState(0); // current visible image index
//   const lockRef = useRef(false); // to debounce scroll/swipe

//   useEffect(() => {
//     // staggered intro
//     const t1 = setTimeout(() => setStep(1), 700);
//     const t2 = setTimeout(() => setStep(2), 950);
//     const t3 = setTimeout(() => setStep(3), 1250);
//     return () => {
//       clearTimeout(t1);
//       clearTimeout(t2);
//       clearTimeout(t3);
//     };
//   }, []);

//   // start audio on first user gesture anywhere except Enter button click
//   useEffect(() => {
//     const onFirstClick = (e: MouseEvent) => {
//       const target = e.target as HTMLElement | null;
//       if (target?.id === "enter-btn") return; // Enter click handled elsewhere
//       if (audioRef.current) audioRef.current.play().catch(() => {});
//       window.removeEventListener("click", onFirstClick);
//     };
//     window.addEventListener("click", onFirstClick);
//     return () => window.removeEventListener("click", onFirstClick);
//   }, []);

//   // wheel handler -> advance one image per wheel 'tick' (debounced)
//   useEffect(() => {
//     const onWheel = (e: WheelEvent) => {
//       if (!showGallery) return;
//       if (lockRef.current) return;
//       lockRef.current = true;
//       const deltaY = e.deltaY;
//       if (deltaY > 20) {
//         setIndex((prev) => Math.min(prev + 1, GALLERY_IMAGES.length - 1));
//       } else if (deltaY < -20) {
//         setIndex((prev) => Math.max(prev - 1, 0));
//       }
//       setTimeout(() => (lockRef.current = false), 600); // throttle
//     };
//     window.addEventListener("wheel", onWheel, { passive: true });
//     return () => window.removeEventListener("wheel", onWheel);
//   }, [showGallery]);

//   // touch support (swipe up/down)
//   useEffect(() => {
//     let startY = 0;
//     const onTouchStart = (e: TouchEvent) => {
//       if (!showGallery) return;
//       startY = e.touches[0].clientY;
//     };
//     const onTouchEnd = (e: TouchEvent) => {
//       if (!showGallery) return;
//       const endY = (e.changedTouches && e.changedTouches[0].clientY) || 0;
//       const diff = startY - endY;
//       if (Math.abs(diff) < 40) return;
//       if (lockRef.current) return;
//       lockRef.current = true;
//       if (diff > 0) {
//         // swipe up -> next
//         setIndex((prev) => Math.min(prev + 1, GALLERY_IMAGES.length - 1));
//       } else {
//         // swipe down -> prev
//         setIndex((prev) => Math.max(prev - 1, 0));
//       }
//       setTimeout(() => (lockRef.current = false), 600);
//     };

//     window.addEventListener("touchstart", onTouchStart, { passive: true });
//     window.addEventListener("touchend", onTouchEnd, { passive: true });
//     return () => {
//       window.removeEventListener("touchstart", onTouchStart);
//       window.removeEventListener("touchend", onTouchEnd);
//     };
//   }, [showGallery]);

//   // handle Enter click: play audio, trigger arch expand animation, then show gallery
//   const handleEnter = async (e?: React.MouseEvent) => {
//     e?.stopPropagation();
//     if (audioRef.current) await audioRef.current.play().catch(() => {});
//     // trigger clone arch expand
//     setArchExpanding(true);
//     // small delay to allow archExpand animation then reveal gallery
//     setTimeout(() => {
//       setEntered(true);
//     }, 50); // keep entered true immediately so original can hide if needed
//     setTimeout(() => {
//       setShowGallery(true);
//       // stop showing the expanding clone after transition
//       setTimeout(() => setArchExpanding(false), 900);
//     }, 850); // this matches the CSS animation duration below
//   };

//   // click on background should not trigger Enter; handled above by first-click audio logic
//   const onBackgroundClick = (e: React.MouseEvent) => {
//     const target = e.target as HTMLElement;
//     if (target?.id === "enter-btn") return;
//     if (audioRef.current) audioRef.current.play().catch(() => {});
//   };

//   return (
//     <div
//       className="min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden"
//       onClick={onBackgroundClick}
//       style={{ fontFamily: "'Cormorant Garamond', serif", position: "relative" }}
//     >
//       {/* Persistent audio element */}
//       <audio ref={audioRef} src="/songs/golden.mp3" preload="auto" loop />

//       {/* ---------------------------
//           Intro (visible until Enter)
//          --------------------------- */}
//       {!entered && (
//         <div className="flex flex-col items-center justify-center" style={{ zIndex: 5 }}>
//           {/* ARCH WITH VIDEO (original intro arch) */}
//           <div
//             ref={archRef}
//             className="relative intro-arch"
//             style={{
//               width: 260,
//               height: 380,
//               borderRadius: "130px 130px 0 0",
//               overflow: "hidden",
//               animation: "zoomIn 1s ease forwards",
//               transition: "transform 1.2s cubic-bezier(.22,.9,.2,1)",
//               boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
//             }}
//           >
//             {/* video inside arch (replace src with your video) */}
//             <video
//               src="/video/v1.mp4"
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="w-full h-full object-cover"
//             />
//           </div>

//           {/* TEXT SECTION */}
//           <div className="text-center mt-8">
//             <p
//               className="text-gray-300 tracking-wide text-sm mb-4 transition-all duration-700"
//               style={{
//                 opacity: step >= 1 ? 1 : 0,
//                 transform: step >= 1 ? "translateY(0)" : "translateY(15px)",
//               }}
//             >
//               A MULTI-DISCIPLINARY DESIGN STUDIO
//             </p>

//             <h1
//               className="text-white text-4xl md:text-5xl leading-snug mb-6 transition-all duration-700"
//               style={{
//                 opacity: step >= 2 ? 1 : 0,
//                 transform: step >= 2 ? "translateY(0)" : "translateY(15px)",
//               }}
//             >
//               Elevating Spaces,
//               <br />
//               Defining Aesthetics, Cultivating Brands
//             </h1>

//             <button
//               id="enter-btn"
//               onClick={handleEnter}
//               className="px-10 py-3 bg-white text-black rounded-full text-lg font-medium transition hover:scale-105 hover:bg-gray-200"
//               style={{
//                 opacity: step >= 3 ? 1 : 0,
//                 transform: step >= 3 ? "translateY(0)" : "translateY(15px)",
//                 transition: "all 0.8s ease",
//               }}
//             >
//               Enter
//             </button>
//           </div>

//           <p className="text-gray-500 mt-8 text-sm tracking-wide">(CLICK ANYWHERE FOR SOUND)</p>
//         </div>
//       )}

//       {/* ---------------------------
//           Arch expand clone for the zoom transition (plays when Enter clicked)
//          --------------------------- */}
//       {archExpanding && (
//         <div
//           className="absolute"
//           style={{
//             top: "50%",
//             left: "50%",
//             width: 260,
//             height: 380,
//             transform: "translate(-50%, -50%) scale(1)",
//             borderRadius: "130px 130px 0 0",
//             overflow: "hidden",
//             zIndex: 60,
//             boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
//             animation: "archExpand 0.85s cubic-bezier(.22,.9,.2,1) forwards",
//           }}
//         >
//           <video
//             src="/video/v1.mp4"
//             autoPlay
//             muted
//             loop
//             playsInline
//             className="w-full h-full object-cover"
//           />
//         </div>
//       )}

//       {/* ---------------------------
//           Gallery view (revealed after animation)
//           - stacked card look
//           - only one image changes per scroll (index state)
//          --------------------------- */}
//       {showGallery && (
//         <div
//           className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#0f0f10] text-white"
//           style={{ zIndex: 10, padding: "40px 20px", boxSizing: "border-box" }}
//         >
//           <div
//             className="gallery-viewport relative w-full max-w-4xl h-[80vh] flex items-center justify-center"
//             style={{ overflow: "hidden" }}
//           >
//             {/* render all images as stacked cards; the current index is centered/visible */}
//             {GALLERY_IMAGES.map((src, i) => {
//               const offset = i - index;
//               // compute transform for a stacked look:
//               const translateY = offset * 24; // vertical offset between stacked cards
//               const scale = Math.max(0.86, 1 - Math.abs(offset) * 0.04);
//               const z = GALLERY_IMAGES.length - Math.abs(offset);
//               const opacity = i === index ? 1 : 0.6 - Math.min(0.4, Math.abs(offset) * 0.15);

//               return (
//                 <div
//                   key={src}
//                   className="absolute rounded-xl overflow-hidden shadow-2xl bg-gray-900"
//                   style={{
//                     width: "72%",
//                     height: "78%",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     transform: `translateY(${translateY}px) scale(${scale})`,
//                     transition: "transform 0.7s cubic-bezier(.22,.9,.2,1), opacity 0.45s",
//                     zIndex: z,
//                     opacity,
//                   }}
//                 >
//                   <img
//                     src={src}
//                     alt={`gallery-${i}`}
//                     className="w-full h-full object-cover"
//                     style={{ display: "block" }}
//                   />
//                 </div>
//               );
//             })}

//             {/* caption / index display */}
//             <div
//               style={{
//                 position: "absolute",
//                 bottom: 24,
//                 left: "50%",
//                 transform: "translateX(-50%)",
//                 zIndex: 70,
//                 textAlign: "center",
//                 width: "100%",
//                 pointerEvents: "none",
//               }}
//             >
//               <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 2 }}>
//                 {index + 1} / {GALLERY_IMAGES.length}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* CSS keyframes + small helper styles */}
//       <style>{`
//         @keyframes zoomIn {
//           0% { transform: scale(0.7) translateY(40px); opacity: 0; }
//           100% { transform: scale(1) translateY(0); opacity: 1; }
//         }

//         @keyframes archExpand {
//           0% {
//             transform: translate(-50%, -50%) scale(1);
//             border-radius: 130px 130px 0 0;
//             opacity: 1;
//           }
//           80% {
//             transform: translate(-50%, -50%) scale(6);
//             border-radius: 30px;
//             opacity: 0.7;
//           }
//           100% {
//             transform: translate(-50%, -50%) scale(6.6);
//             border-radius: 0px;
//             opacity: 0;
//           }
//         }

//         /* make sure body background behind gallery is dark */
//         :root, html, body {
//           background: #000;
//         }

//         /* small responsive tweaks */
//         @media (max-width: 768px) {
//           .intro-arch { width: 200px !important; height: 300px !important; border-radius: 100px 100px 0 0 !important; }
//         }
//       `}</style>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useRef, useState } from "react";

// @ts-ignore
export default function GalleryIntro(): JSX.Element {
  const [step, setStep] = useState(0);
  const [entered, setEntered] = useState(false);
  const [archExpanded, setArchExpanded] = useState(false);
  const [galleryVisible, setGalleryVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wheelLockRef = useRef(false);
  const archRef = useRef<HTMLDivElement | null>(null);
  const cloneRef = useRef<HTMLDivElement | null>(null);

  const GALLERY_IMAGES = [
    "/images/hand.jpg",
    "/images/17.jpg",
    "/images/16.jpg",
    "/images/11.jpg",
    "/images/6.jpg",
    "/images/13.jpg",
    "/images/8.jpg",
    "/images/4.jpg",
    "/images/15.jpg",
    "/images/2.jpg",
    "/images/7.jpg",
    "/images/10.jpg",
    "/images/14.jpg",
    "/images/3.jpg",
    "/images/12.jpg",
    "/images/9.jpg",
    "/images/5.jpg",
    "/images/1.jpg",
    

  ];

  const TITLES = [
    "DTU-Holding Hands",
    "First Date",
    "MCD",
    "WAffle",
    "Lego us",
    "Pretty You",
    "First Letter",
    "Awesome u",
    "awesome us",
    "strong strong",
    "Anime kiss",
    "Real kiss",
    "omg kiss",
    "Heart",
    "YOO",
    "Againnnn",
    "Cutesy",
    "Wonder Women",
  ];

  const GALLERY_BG = "/mnt/data/a1dfe23c-c536-468c-bf15-35e5e83a26bd.png";

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 700);
    const t2 = setTimeout(() => setStep(2), 950);
    const t3 = setTimeout(() => setStep(3), 1250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleBackgroundClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target?.id !== "enter-btn") {
      audioRef.current?.play().catch(() => {});
    }
  };

  const handleEnter = () => {
    audioRef.current?.play().catch(() => {});
    setEntered(true);

    setTimeout(() => setArchExpanded(true), 40);

    setTimeout(() => {
      setGalleryVisible(true);
      setTimeout(() => {
        document.body.style.overflow = "hidden";
      }, 50);
    }, 950);
  };

  const changeIndex = (dir: number) => {
    if (wheelLockRef.current) return;
    wheelLockRef.current = true;
    const next = Math.min(Math.max(index + dir, 0), GALLERY_IMAGES.length - 1);
    setIndex(next);
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 800);
  };

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!galleryVisible) return;
      if (e.deltaY > 10) changeIndex(1);
      else if (e.deltaY < -10) changeIndex(-1);
      e.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });

    const onKey = (e: KeyboardEvent) => {
      if (!galleryVisible) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") changeIndex(1);
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") changeIndex(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [galleryVisible, index]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center overflow-hidden relative"
      onClick={handleBackgroundClick}
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        backgroundColor: "#2E0F0C",
      }}
    >
      <audio ref={audioRef} src="/songs/golden.mp3" preload="auto" />

      {!entered && (
        <div
          className="flex flex-col items-center justify-center"
          style={{ zIndex: 5 }}
        >
          <div
            ref={archRef}
            className="relative"
            style={{
              width: 260,
              height: 380,
              borderRadius: "130px 130px 0 0",
              overflow: "hidden",
              animation:
                "zoomInPerfect 1s cubic-bezier(.22,.9,.2,1) forwards",
              boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
            }}
          >
            <video
              src="/video/v1.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-center mt-10">
            <p
              className="text-gray-300 tracking-wide text-sm mb-4 transition-all duration-700"
              style={{
                opacity: step >= 1 ? 1 : 0,
                transform: step >= 1 ? "translateY(0)" : "translateY(15px)",
              }}
            >
              MILES APART GALLERY (1712)
            </p>

            <h1
              className="text-white text-4xl md:text-5xl leading-snug mb-6 transition-all duration-700"
              style={{
                opacity: step >= 2 ? 1 : 0,
                transform: step >= 2 ? "translateY(0)" : "translateY(15px)",
              }}
            >
              Because some HEARTS<br />
              Stay close, no matter the DISTANCE
            </h1>

            <button
              id="enter-btn"
              onClick={handleEnter}
              className="px-10 py-3 bg-white text-black rounded-full text-lg font-medium transition hover:scale-105 hover:bg-gray-200"
              style={{
                opacity: step >= 3 ? 1 : 0,
                transform: step >= 3 ? "translateY(0)" : "translateY(15px)",
                transition: "all 0.8s ease",
              }}
            >
              Enter
            </button>
          </div>

          <p className="text-gray-500 mt-10 text-sm tracking-wide">
            (CLICK ANYWHERE FOR SOUND)
          </p>
        </div>
      )}

      {entered && (
        <div
          ref={cloneRef}
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            width: 260,
            height: 380,
            transform: "translate(-50%, -50%) scale(1)",
            borderRadius: "130px 130px 0 0",
            overflow: "hidden",
            zIndex: 50,
            animation: archExpanded
              ? "archPerfectExpand 0.85s cubic-bezier(.22,.9,.2,1) forwards"
              : undefined,
            boxShadow: "none",
          }}
        >
          <video
            src="/video/v1.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {entered && !archExpanded && setTimeout(() => setArchExpanded(true), 20)}

      {galleryVisible && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundImage: `url('${GALLERY_BG}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "#311512",
            zIndex: 10,
            animation: "galleryFadeIn 0.6s ease forwards",
          }}
        >
          <div
            className="relative w-[80%] max-w-6xl h-[78vh] flex items-center justify-center"
            style={{ pointerEvents: "auto" }}
          >
            {GALLERY_IMAGES.map((src, i) => {
              const offset = i - index;
              const abs = Math.abs(offset);

              const scale = Math.max(0.88 - abs * 0.03, 0.75);
              const translateY = offset * 18;
              const z = GALLERY_IMAGES.length - abs;
              const opacity = offset === 0 ? 1 : Math.max(0.5 - abs * 0.12, 0.15);
              const rotate = offset * (offset > 0 ? 1 : -1) * 1.5;

              const isActive = offset === 0;

              return (
                <div
                  key={i}
                  className={`absolute rounded-xl overflow-hidden shadow-2xl bg-black transition-all duration-700 gallery-card ${
                    isActive ? "gallery-reveal" : ""
                  }`}
                  style={{
                    width: "70%",
                    height: "70%",
                    transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
                    zIndex: z,
                    opacity,
                    transitionTimingFunction: "cubic-bezier(.22,.9,.2,1)",
                  }}
                >
                  <img
                    src={src}
                    className="max w-full max h-full object-contain"
                  />
                </div>
              );
            })}

            <div
              className="absolute bottom-8 left-10 text-white transition-all duration-700"
              style={{
                opacity: 1,
                animation: "textReveal 1s ease forwards",
                animationDelay: "0.9s",
              }}
            >
              <div className="text-xs text-gray-200 tracking-widest">Memories</div>
              <h3 className="text-3xl mt-2">{TITLES[index]}</h3>
            </div>

            <div
              className="absolute right-10 bottom-8 text-white text-sm transition-all duration-700"
              style={{
                opacity: 1,
                animation: "textReveal 1s ease forwards",
                animationDelay: "0.9s",
              }}
            >
              {index + 1} / {GALLERY_IMAGES.length}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes zoomInPerfect {
          0% { transform: scale(0.75) translateY(30px); opacity: 0; }
          60% { transform: scale(1.03) translateY(-6px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        @keyframes archPerfectExpand {
          0% { transform: translate(-50%, -50%) scale(1); border-radius:130px 130px 0 0; }
          50% { transform: translate(-50%, -50%) scale(4.6); border-radius:40px; }
          70% { transform: translate(-50%, -50%) scale(8); border-radius:0px; }
          100% { transform: translate(-50%, -50%) scale(13); opacity:0; border-radius:0px; }
        }

        @keyframes galleryFadeIn {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* IMAGE REVEAL: left-to-right mask + zoom-in */
        .gallery-reveal img {
          animation: revealMask 0.95s cubic-bezier(.22,.9,.2,1) forwards,
                     revealZoom 0.95s ease forwards;
          transform-origin: center;
        }

        @keyframes revealMask {
          0%   { clip-path: inset(0 100% 0 0); }
          100% { clip-path: inset(0 0% 0 0); }
        }

        @keyframes revealZoom {
          0%   { transform: scale(0.92); }
          100% { transform: scale(1); }
        }

        /* text appears AFTER image animation */
        @keyframes textReveal {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}
