import React from 'react';

// Define the component props to accept scrollY
interface MahiIntroProps {
    scrollY: number;
}

const MahiIntro: React.FC<MahiIntroProps> = ({ scrollY }) => {
  // Calculate the inverse scroll translation (moves slower, opposite direction)
  // Divide by a higher number (e.g., 5 or 10) to slow it down. We use -scrollY/8
  const translateY = -scrollY * 0.125; 
    
  const polaroids = [
    { url: '[https://placehold.co/200x250/FBE7C6/8B4513?text=Photo+1](https://placehold.co/200x250/FBE7C6/8B4513?text=Photo+1)', rotation: '-rotate-6', style: 'top-0 left-0' },
    { url: '[https://placehold.co/220x280/FFC7D8/8B4513?text=Photo+2](https://placehold.co/220x280/FFC7D8/8B4513?text=Photo+2)', rotation: 'rotate-3', style: 'top-20 left-1/4' },
    { url: '[https://placehold.co/180x230/9EDCFF/8B4513?text=Photo+3](https://placehold.co/180x230/9EDCFF/8B4513?text=Photo+3)', rotation: '-rotate-12', style: 'top-10 right-0' },
    { url: '[https://placehold.co/210x260/D1B2E6/8B4513?text=Photo+4](https://placehold.co/210x260/D1B2E6/8B4513?text=Photo+4)', rotation: 'rotate-6', style: 'bottom-0 right-1/4' },
  ];

  // Custom CSS for the zig-zag border effect (as before)
  const zigZagStyle = `
    .zig-zag-bottom {
      /* [Previous complex clip-path code] */
      clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), 98% 100%, 96% calc(100% - 20px), 94% 100%, 92% calc(100% - 20px), 90% 100%, 88% calc(100% - 20px), 86% 100%, 84% calc(100% - 20px), 82% 100%, 80% calc(100% - 20px), 78% 100%, 76% calc(100% - 20px), 74% 100%, 72% calc(100% - 20px), 70% 100%, 68% calc(100% - 20px), 66% 100%, 64% calc(100% - 20px), 62% 100%, 60% calc(100% - 20px), 58% 100%, 56% calc(100% - 20px), 54% 100%, 52% calc(100% - 20px), 50% 100%, 48% calc(100% - 20px), 46% 100%, 44% calc(100% - 20px), 42% 100%, 40% calc(100% - 20px), 38% 100%, 36% calc(100% - 20px), 34% 100%, 32% calc(100% - 20px), 30% 100%, 28% calc(100% - 20px), 26% 100%, 24% calc(100% - 20px), 22% 100%, 20% calc(100% - 20px), 18% 100%, 16% calc(100% - 20px), 14% 100%, 12% calc(100% - 20px), 10% 100%, 8% calc(100% - 20px), 6% 100%, 4% calc(100% - 20px), 2% 100%, 0 calc(100% - 20px));
    }
  `;

  return (
    <section id="about" className="bg-white" 
      // Apply the calculated transform for parallax effect
      style={{ transform: `translateY(${translateY}px)` }}
    >
      
      <style dangerouslySetInnerHTML={{ __html: zigZagStyle }} />

      {/* --- Part 1: Text Introduction --- */}
      <div className="py-24 px-4 sm:px-8 bg-amber-50 zig-zag-bottom mb-20">
        {/* ... (Rest of the Text Introduction content) ... */}
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-8xl font-amatic font-bold text-amber-900 mb-6 tracking-wider leading-tight uppercase">
            This is Mahi's World
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Welcome to the special corner of the internet dedicated entirely to the most incredible person I know. This is a celebration of her boundless kindness, her infectious laugh, and the thousand little moments that make our story the best one.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed mt-4 max-w-2xl mx-auto">
            Get ready to explore her passions, our milestones, and the beautiful future we're building together.
          </p>
        </div>
      </div>
      
      {/* --- Part 2: Polaroid Gallery --- */}
      <div className="py-20 px-4 sm:px-8 bg-white">
        {/* ... (Rest of the Polaroid Gallery content) ... */}
        <div className="container mx-auto max-w-6xl">
            <h3 className="text-4xl font-serif text-pink-700 mb-12 text-center border-b pb-4 border-pink-100">
                Moments Caught on Film
            </h3>
            <div className="relative h-[450px]">
                {polaroids.map((photo, index) => (
                    <div 
                        key={index}
                        className={`absolute w-48 h-60 bg-white shadow-xl p-2 border-4 border-gray-100 transform ${photo.rotation} transition-transform duration-500 ease-in-out hover:scale-110 hover:shadow-2xl cursor-pointer ${photo.style}`}
                        style={{
                            left: photo.style.includes('left') ? `calc(${photo.style.split(' ')[1]} + ${index * 10}px)` : undefined,
                            right: photo.style.includes('right') ? `calc(${photo.style.split(' ')[1]} + ${index * 10}px)` : undefined,
                            top: photo.style.includes('top') ? `calc(${photo.style.split(' ')[1]} + ${index * 20}px)` : undefined,
                            bottom: photo.style.includes('bottom') ? `calc(${photo.style.split(' ')[1]} - ${index * 20}px)` : undefined,
                            zIndex: 10 + index 
                        }}
                    >
                        <div 
                            className="w-full h-4/5 bg-gray-200 flex items-center justify-center text-sm text-gray-500"
                            style={{ backgroundImage: `url(${photo.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        >
                        </div>
                        <p className="text-center text-xs text-gray-600 pt-2">
                           {`Memory #${index + 1}`}
                        </p>
                    </div>
                ))}
            </div>
            
        </div>
      </div>
      
    </section>
  );
};

export default MahiIntro;