import React from "react";

const ErosIntro: React.FC = () => {
  return (
    <section className="w-full bg-[#4D233F] py-24 px-4 sm:px-8 overflow-hidden">
      {/* --------- MAIN CONTAINER --------- */}
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center gap-16">

        {/* --------- LEFT OVAL IMAGE --------- */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="aspect-[3/4] w-72 sm:w-80 md:w-96 overflow-hidden rounded-[50%] shadow-2xl">
            <img
              src="/your-image.jpg"
              alt="Eros Portrait"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* --------- RIGHT TEXT --------- */}
        <div className="w-full md:w-1/2 text-left">

          {/* Heading */}
          <h1
            className="
              text-[64px] sm:text-[80px] md:text-[96px] 
              font-serif font-light 
              leading-[0.9] tracking-wide 
              text-[#E9C6B3] mb-10
            "
          >
            HI, I'M EROS
          </h1>

          {/* Paragraphs */}
          <p className="text-[#EAD7D0] text-[16px] leading-relaxed mb-5 max-w-lg">
            I am more than just a website template; I am an invitation to embrace the allure of captivating design and the elegance of refined aesthetics.
          </p>

          <p className="text-[#EAD7D0] text-[16px] leading-relaxed mb-5 max-w-lg">
            I believe in the power of passion to inspire and the allure of sophistication to captivate. With every pixel, I strive to evoke emotions, ignite desires, and leave a lasting impression on all who encounter me.
          </p>

          <p className="text-[#EAD7D0] text-[16px] leading-relaxed max-w-lg">
            My design is a reflection of my essence—bold, alluring, and undeniably sophisticated. From striking visuals to sleek typography, every element is meticulously crafted to draw you in and keep you enchanted.
          </p>

        </div>
      </div>
    </section>
  );
};

export default ErosIntro;
