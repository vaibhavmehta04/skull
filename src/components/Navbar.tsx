import React from 'react';

const Navbar: React.FC = () => {
  const navLinks = [
    { name: "INVISIBLE STRING", href: "/music" },
    { name: "US", href: "/gallery" },
    { name: "Future Dreams", href: "#dreams" },
    { name: "Our Playlist", href: "#playlist" },
    { name: "Secret Message", href: "#secret" },
  ];

  return (
    <div className="bg-amber-50 shadow-lg sticky top-0 z-50 border-b border-amber-200">
      
      <div className="container mx-auto px-4 py-6 text-center">
        
        {/* Title/Branding */}
        <div className="mb-4">
          <h1 className="text-6xl font-serif text-amber-900 tracking-wider italic">
            Welcome to Mahi's World!
          </h1>
        </div>

        {/* Navigation Links - FINAL FIXED LAYOUT */}
        <div className="flex justify-center">
          
          {/* FIX: Using flex and gap directly on the UL/menu container */}
          <ul className="flex justify-center p-0 gap-4 list-none">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  // Added 'btn-ghost' (DaisyUI) for better button spacing/padding
                  className="btn btn-ghost text-lg font-medium text-amber-800 hover:text-amber-600 hover:bg-amber-100/50 rounded-lg transition duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
    </div>
  );
};

export default Navbar;