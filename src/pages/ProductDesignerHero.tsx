"use client";

import React from "react";

const ProductDesignerHero: React.FC = () => {
  return (
    <section className="w-full min-h-screen bg-[#050505] text-white flex flex-col">
      {/* TOP BAR + TITLE BLOCK */}
      <div className="w-full mx-auto max-w-6xl px-4 pt-10 pb-8">
        {/* Top row: logo + nav/right CTA */}
        <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-neutral-300 mb-6">
          {/* Left logo block */}
          <div className="flex items-center gap-2">
            <div className="font-black text-[16px] leading-none">
              RADAVILLE
              <br />
              <span className="text-[10px] tracking-[0.35em]">STUDIO</span>
            </div>
          </div>

          {/* Middle crumbs */}
          <div className="hidden md:flex items-center gap-6 text-[11px]">
            <span>[ 00 ]</span>
            <span>1 – 3</span>
            <span>Casa Paz</span>
          </div>

          {/* Right menu */}
          <div className="flex items-center gap-8">
            <button className="hidden md:inline text-[11px]">
              01 <span className="ml-1">Work</span>
            </button>
            <button className="text-[11px] underline underline-offset-4">
              Menu
            </button>
          </div>
        </div>

        {/* Big heading + description */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 border-t border-neutral-700 pt-8">
          {/* HUGE TITLE */}
          <h1 className="text-[40px] leading-[0.9] sm:text-[64px] md:text-[80px] lg:text-[96px] xl:text-[112px] font-extrabold tracking-[0.08em] uppercase">
            Product Designer
          </h1>

          {/* Description + CTA on right */}
          <div className="flex-1 flex flex-col gap-4 md:pl-10 text-[13px] leading-relaxed text-neutral-200">
            <p>
              I&apos;m currently orchestrating experiences at Hero Digital for a
              leading tech company that rhymes with Snapple, headquartered in
              Cupertino, California.
            </p>
            <p>
              I&apos;m a passionate designer with many years of experience who
              uses research, data, and thoughtful design to create delightful
              products that scale.
            </p>

            <div className="mt-2 flex justify-end">
              <button className="text-[11px] uppercase tracking-[0.2em] border border-neutral-500 px-4 py-2 rounded-full hover:bg-white hover:text-black transition">
                Get in touch →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN VISUAL AREA */}
      <div className="w-full flex-1 flex justify-center pb-10">
        <div className="w-full max-w-6xl px-4">
          <div
            className="relative w-full rounded-[52px] overflow-hidden pt-10 pb-16 px-6 md:px-10 mt-4"
            style={{
              backgroundColor: "#f5eae2",
              backgroundImage: `
                linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          >
            {/* Center portrait */}
            <div className="relative flex justify-center">
              <div className="relative w-[210px] sm:w-[240px] md:w-[260px] lg:w-[280px]">
                <img
                  src="/images/your-photo.png" // TODO: replace with your photo
                  alt="Portrait"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* FLOATING BADGES / STICKERS */}
            {/* Top-left circle */}
            <div className="hidden sm:flex items-center justify-center absolute -top-10 left-16">
              <div className="w-[130px] h-[130px] rounded-full bg-[#45d1c5] text-black flex flex-col items-center justify-center text-center text-[11px] font-semibold shadow-lg rotate-[-6deg]">
                <span className="text-[18px] mb-1">Design</span>
                <span>Strategy</span>
              </div>
            </div>

            {/* Bottom-left yellow sticker */}
            <div className="hidden sm:block absolute bottom-10 left-10 rotate-[-8deg]">
              <div className="bg-[#ffd838] text-black px-6 py-4 rounded-[18px] text-[11px] font-bold shadow-xl">
                <div>E–COMM. www.</div>
                <div>EXPERIENCES</div>
              </div>
            </div>

            {/* Bottom-center orange sticker */}
            <div className="hidden sm:block absolute bottom-6 left-1/2 -translate-x-1/2 rotate-[8deg]">
              <div className="bg-[#ff7c2b] text-black px-6 py-4 rounded-[18px] text-[11px] font-bold shadow-xl whitespace-nowrap">
                MOTION &amp; INTERACTION DESIGN
              </div>
            </div>

            {/* Mid-right pink sticker */}
            <div className="hidden sm:block absolute top-1/2 right-16 translate-y-[-40%] rotate-[6deg]">
              <div className="bg-[#ff4a7a] text-white px-5 py-3 rounded-[18px] text-[11px] font-bold shadow-xl whitespace-nowrap">
                USER EXPERIENCE DESIGN©
              </div>
            </div>

            {/* Bottom-right aqua sticker */}
            <div className="hidden sm:block absolute bottom-12 right-6 rotate-[10deg]">
              <div className="bg-[#57d9e7] text-black px-5 py-4 rounded-[18px] text-[11px] font-bold shadow-xl whitespace-nowrap">
                BRANDING &amp;
                <br />
                IDENTITY ©&apos;22
              </div>
            </div>

            {/* Bottom-right circle sticker */}
            <div className="hidden sm:flex items-center justify-center absolute bottom-[-30px] left-[65%]">
              <div className="w-[120px] h-[120px] rounded-full bg-[#b3f36b] text-black flex items-center justify-center text-center text-[10px] font-semibold shadow-lg rotate-[8deg] uppercase tracking-[0.15em]">
                Usability Testing
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Small bottom spacer so nothing touches screen edge */}
      <div className="h-6" />
    </section>
  );
};

export default ProductDesignerHero;
