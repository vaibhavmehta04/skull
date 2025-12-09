"use client";

import React from "react";

export default function ErosFeatures() {
  return (
    <section className="w-full bg-[#E8D6CC] py-20 px-6 md:px-12 lg:px-24 font-[Cormorant]">
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl tracking-wide font-light">
          CAPTIVATE YOUR AUDIENCE
        </h2>
        <p className="text-xl md:text-2xl italic mt-2">
          with the elegance and allure of Eros
        </p>
      </div>

      {/* 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
        {/* ------------------- CARD 1 ------------------- */}
        <div className="relative bg-[#EADCD2] rounded-2xl shadow-md px-10 pt-24 pb-16 text-center">
          {/* Image on TOP */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2">
            <div className="w-40 h-40 rounded-full overflow-hidden shadow-xl border-[6px] border-[#EADCD2]">
              <img
                src="/images/feature1.jpg"
                alt="Feature"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h3 className="text-2xl tracking-wide mb-4">VERSATILE FUNCTIONALITY</h3>
          <p className="text-sm leading-relaxed text-gray-700">
            My customizable options empower you to tailor your website to your
            unique needs and preferences. Whether you’re showcasing a portfolio
            or promoting services, I’ve got you covered.
          </p>
        </div>

        {/* ------------------- CARD 2 ------------------- */}
        <div className="relative bg-[#EADCD2] rounded-2xl shadow-md px-10 pt-16 pb-24 text-center">
          {/* Image on BOTTOM */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2">
            <div className="w-40 h-40 rounded-full overflow-hidden shadow-xl border-[6px] border-[#EADCD2]">
              <img
                src="/images/feature2.jpg"
                alt="Feature"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h3 className="text-2xl tracking-wide mb-4 mt-4">CAPTIVATING DESIGN</h3>
          <p className="text-sm leading-relaxed text-gray-700">
            I offer captivating designs that seamlessly blend allure and
            sophistication, ensuring your website stands out and leaves a lasting
            impression on your audience.
          </p>
        </div>

        {/* ------------------- CARD 3 ------------------- */}
        <div className="relative bg-[#EADCD2] rounded-2xl shadow-md px-10 pt-24 pb-16 text-center">
          {/* Image on TOP */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2">
            <div className="w-40 h-40 rounded-full overflow-hidden shadow-xl border-[6px] border-[#EADCD2]">
              <img
                src="/images/feature3.jpg"
                alt="Feature"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h3 className="text-2xl tracking-wide mb-4">LASTING IMPRESSION</h3>
          <p className="text-sm leading-relaxed text-gray-700">
            With bold visuals, sleek typography, and refined aesthetics, I help
            you create a website that leaves a long-lasting impression—long after
            they’ve clicked away.
          </p>
        </div>
      </div>
    </section>
  );
}
