"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LettersScroll from "../components/LettersScroll";
import CmdLoader from "../components/CmdLoader"; // adjust path if needed

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <div
      className="relative min-h-screen w-full bg-black text-white"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {/* CMD LOADER OVERLAY */}
      {showLoader && (
        <CmdLoader
          onDone={() => {
            setShowLoader(false);
          }}
        />
      )}

      {/* Actual page content – will only be visible after loader finishes */}
      {!showLoader && (
        <>
          {/* <Navbar /> */}
          <Hero />
          <LettersScroll />
        </>
      )}
    </div>
  );
}
