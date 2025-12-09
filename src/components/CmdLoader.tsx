// "use client";

// import React, { useEffect, useState } from "react";

// type CmdLoaderProps = {
//   onDone: () => void;
// };

// const LINES = [
//   "BOOTING MILES APART GALLERY (1712)...",
//   "Establishing secure long-distance connection... ✅",
//   "Syncing memories, letters and photographs...",
//   "Calibrating heartbeats on both sides of the screen... ",
//   "Happiest Birthday, Mahi! 🎉🎂❤️",

//   "Launching experience..."
// ];

// const TYPING_SPEED = 40;  // ms per char
// const LINE_PAUSE = 350;   // ms between lines
// const AFTER_DONE_DELAY = 400;

// export default function CmdLoader({ onDone }: CmdLoaderProps) {
//   const [text, setText] = useState("");
//   const [lineIndex, setLineIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(0);

//   useEffect(() => {
//     let timeout: ReturnType<typeof setTimeout>;


//     // all lines done -> trigger finish
//     if (lineIndex >= LINES.length) {
//       timeout = setTimeout(() => {
//         onDone();
//       }, AFTER_DONE_DELAY);
//       return () => clearTimeout(timeout);
//     }

//     const currentLine = LINES[lineIndex];

//     if (charIndex < currentLine.length) {
//       timeout = setTimeout(() => {
//         setText((prev) => prev + currentLine.charAt(charIndex));
//         setCharIndex((c) => c + 1);
//       }, TYPING_SPEED);
//     } else {
//       // line finished
//       timeout = setTimeout(() => {
//         setText((prev) => prev + "\n");
//         setCharIndex(0);
//         setLineIndex((l) => l + 1);
//       }, LINE_PAUSE);
//     }

//     return () => clearTimeout(timeout);
//   }, [charIndex, lineIndex, onDone]);

//   return (
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
//       {/* Outer "terminal" frame – feel free to tweak with daisyUI card styles if you want */}
//       <div className="w-[90vw] max-w-xl rounded-lg border border-emerald-500/40 bg-gradient-to-b from-black via-black/95 to-black/95 shadow-[0_0_40px_rgba(16,185,129,0.35)] p-3 md:p-4">
//         {/* Header bar (like window controls) */}
//         <div className="mb-2 flex items-center justify-between text-[11px] text-emerald-300/80">
//           <div className="flex items-center gap-2">
//             <span className="h-2 w-2 rounded-full bg-red-500" />
//             <span className="h-2 w-2 rounded-full bg-yellow-400" />
//             <span className="h-2 w-2 rounded-full bg-emerald-500" />
//           </div>
//           <span className="tracking-[0.25em] uppercase">
//             miles-apart-terminal
//           </span>
//           <span>vaibhav Mehta</span>
//         </div>

//         {/* Terminal body */}
//         <div className="min-h-[150px] rounded-md border border-emerald-500/30 bg-black/90 px-3 py-2">
//           <pre className="whitespace-pre-wrap text-xs md:text-sm leading-snug text-emerald-300 font-mono">
//             {text}
//             <span className="inline-block h-4 w-[7px] bg-emerald-400 ml-1 animate-pulse" />
//           </pre>
//         </div>

//         <p className="mt-2 text-[10px] text-emerald-500/70 font-mono text-right">
//           Press nothing. Just let it connect…
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";

type CmdLoaderProps = {
  onDone: () => void;
};

const LINES = [
  "BOOTING MILES APART GALLERY (1712)...",
  "Establishing secure long-distance connection... ✅",
  "Syncing memories, letters and photographs...",
  "Calibrating heartbeats on both sides of the screen... ",
  "Happiest Birthday, Mahi! 🎉🎂❤️",
  "Launching experience..."
];

const TYPING_SPEED = 40;  // ms per char
const LINE_PAUSE = 350;   // ms between lines
const AFTER_DONE_DELAY = 400;

export default function CmdLoader({ onDone }: CmdLoaderProps) {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    // all lines done -> trigger finish
    if (lineIndex >= LINES.length) {
      timeout = setTimeout(() => {
        // Mark as played so it won't show again
        try {
          if (typeof window !== "undefined") {
            localStorage.setItem("milesApartLoaderPlayed", "true");
          }
        } catch (e) {
          // ignore storage errors (private mode etc)
        }
        onDone();
      }, AFTER_DONE_DELAY);
      return () => clearTimeout(timeout);
    }

    const currentLine = LINES[lineIndex];

    if (charIndex < currentLine.length) {
      timeout = setTimeout(() => {
        setText((prev) => prev + currentLine.charAt(charIndex));
        setCharIndex((c) => c + 1);
      }, TYPING_SPEED);
    } else {
      // line finished
      timeout = setTimeout(() => {
        setText((prev) => prev + "\n");
        setCharIndex(0);
        setLineIndex((l) => l + 1);
      }, LINE_PAUSE);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, lineIndex, onDone]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      {/* Outer "terminal" frame */}
      <div className="w-[90vw] max-w-xl rounded-lg border border-emerald-500/40 bg-gradient-to-b from-black via-black/95 to-black/95 shadow-[0_0_40px_rgba(16,185,129,0.35)] p-3 md:p-4">
        {/* Header bar (window controls) */}
        <div className="mb-2 flex items-center justify-between text-[11px] text-emerald-300/80">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>
          <span className="tracking-[0.25em] uppercase">
            miles-apart-terminal
          </span>
          <span>vaibhav Mehta</span>
        </div>

        {/* Terminal body */}
        <div className="min-h-[150px] rounded-md border border-emerald-500/30 bg-black/90 px-3 py-2">
          <pre className="whitespace-pre-wrap text-xs md:text-sm leading-snug text-emerald-300 font-mono">
            {text}
            <span className="inline-block h-4 w-[7px] bg-emerald-400 ml-1 animate-pulse" />
          </pre>
        </div>

        <p className="mt-2 text-[10px] text-emerald-500/70 font-mono text-right">
          Press nothing. Just let it connect…
        </p>
      </div>
    </div>
  );
}
