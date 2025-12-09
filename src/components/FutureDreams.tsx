import React from 'react';

// Define the component props to accept scrollY
interface FutureDreamsProps {
    scrollY: number;
}

// Data for future goals and trips (as before)
const futurePlans = [
  { icon: '✈️', title: 'Bali Honeymoon', detail: 'Sun-drenched beaches, exploring ancient temples, and finally learning to surf together.', color: 'bg-indigo-100' },
  { icon: '🏡', title: 'Our First Home', detail: 'A place with a dedicated reading nook, a little garden, and a big kitchen for our messy cooking nights.', color: 'bg-pink-100' },
  { icon: '📚', title: 'Launch a Joint Project', detail: 'Starting that joint creative venture we always talk about—maybe a food blog or a small handmade shop!', color: 'bg-yellow-100' },
];

const FutureDreams: React.FC<FutureDreamsProps> = ({ scrollY }) => {
    // Calculate the scroll translation (moves faster than 1:1 scroll)
    // We use scrollY * 0.25, meaning it moves 25% faster than normal content.
    const translateY = scrollY * 0.25; 

  return (
    <section id="dreams" className="py-24 px-4 sm:px-8 bg-pink-50"
        // Apply the calculated transform for parallax effect
        style={{ transform: `translateY(${translateY}px)` }}
    >
      <div className="container mx-auto max-w-6xl text-center mb-16">
        <h2 className="text-6xl font-script text-pink-700 mb-4 tracking-wide">
          Our Adventures to Come
        </h2>
        <p className="text-xl text-gray-600">
          A few things I can't wait to check off our bucket list, with you right beside me.
        </p>
      </div>

      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {futurePlans.map((plan, index) => (
          <div key={index} className={`card w-full shadow-xl transition-all duration-500 hover:scale-[1.03] overflow-hidden border border-gray-100 ${plan.color}`}>
            <div className="card-body p-8 text-center">
                <span className="text-6xl mx-auto mb-4">{plan.icon}</span>
                <h3 className="card-title text-2xl text-pink-800 mx-auto mb-2">{plan.title}</h3>
                <p className="text-gray-700">{plan.detail}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-16">
        <p className="text-2xl italic font-script text-pink-500">
          "... and countless unplanned, wonderful surprises to come."
        </p>
      </div>
    </section>
  );
};

export default FutureDreams;