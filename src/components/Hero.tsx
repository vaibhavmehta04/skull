import  { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const heroRef = useRef(null);
  const scrollNameRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );

    gsap.to(scrollNameRef.current, {
      xPercent: -50,
      repeat: -1,
      ease: "linear",
      duration: 30,
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-black text-white overflow-hidden font-sans"
    >
      {/* Scrolling Name in Background */}
      <div className="absolute top-[30%] left-0 w-full text-[7rem] sm:text-[11rem] font-extrabold tracking-tight uppercase opacity-10 whitespace-nowrap text-white pointer-events-none z-0">
        <div ref={scrollNameRef} className="inline-block w-full">
           Anchalia Rayna &nbsp; Anchalia Rayna &nbsp; Anchalia Rayna &nbsp; Anchalia Rayna
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8 py-16">
        {/* Navbar */}
        <div className="flex justify-between items-center text-sm text-gray-400 uppercase tracking-wide pb-8">
          <div className="flex items-center gap-4">
  <div className="text-white font-bold text-base">Rayna Anchalia </div>
  <a
    href="/images/resume.pdf"
    download
    className="bg-primaryPurple text-white px-3 py-1 rounded-md text-xs font-semibold hover:bg-opacity-80 transition"
  >
    Resume
  </a>
</div>

          <div className="space-x-6 hidden sm:flex">
            <a href="/gallery" className="hover:text-white">US</a>

            <a href="/music" className="hover:text-white">INVISIBLE STRING</a>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          {/* Left: Image */}
          {/* Left: Circular Image */}
<div className="flex justify-center md:justify-start">
<img
  src="/images/pfp.jpeg"
  alt="Sreyansh Mehta"
  className="w-[280px] h-[280px] object-cover object-[center_-90px] rounded-full shadow-lg border-4 border-primaryPurple"
/>

</div>

          {/* Right: Headings */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-right uppercase leading-[1.1]">
              Introducing <span className="text-primaryPurple">Rayna -</span>
            </h1>
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold uppercase text-left">
              The One And Only
            </h1>
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold uppercase text-left text-primaryGreen">
               Prettiest Birthday
            </h1>
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold text-right uppercase text-primaryGreen">
              Girl <span className="text-white">//</span>
            </h1>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mt-16">
          {/* Experience */}
          <div className="bg-[#1c1c1c] p-8 rounded-2xl shadow-inner max-w-md">
            <div className="text-5xl sm:text-6xl font-black text-white tracking-tight">
              21 <span className="text-primaryPurple">YEAR</span>
              <span className="text-primaryGreen text-4xl align-top pl-1">+</span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base pt-4 leading-relaxed">
              Rayna is sweet, caring, loving, talented, beautiful, intelligent, funny, and the most amazing person I have ever met. She lights up my world in ways I never thought possible. Every moment with her is a treasure, and I am endlessly grateful to have her by my side.
            </p>
          </div>

          {/* Testimonial */}
          <div className="bg-[#121212] p-8 rounded-2xl shadow-inner self-end md:ml-auto">
            <div className="text-primaryPurple text-2xl mb-3">★★★★★</div>
            <p className="text-white text-lg sm:text-xl font-medium leading-snug">
              HAPPIEST 21ST BIRTHDAY RAYNA ANCHALIA.
I WISH I WAS THERE TO CELEBRATE THIS WITH YOU BUT I AM NOT.
ENJOY YOUR DAY TO THE FULLEST.
            </p>
            <p className="mt-4 text-gray-400 text-sm">– SREYANSH MEHTA</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
