import React from 'react';

const Playlist: React.FC = () => {
    // NOTE: Replace this with your actual Spotify or YouTube Embed URL!
    // This example link is a generic Spotify playlist.
    const playlistEmbedUrl = "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator"; 

    return (
        <section id="playlist" className="py-24 px-4 sm:px-8 bg-white">
            <div className="container mx-auto max-w-4xl text-center mb-16">
                
                <h2 className="text-6xl font-script text-pink-700 mb-4 tracking-wide">
                    🎧 Our Soundtrack 🎶
                </h2>
                <p className="text-xl text-gray-600 mb-10">
                    The songs that defined our first dates, our road trips, and every quiet moment in between. Turn up the volume!
                </p>
            </div>

            <div className="flex justify-center">
                <div className="w-full max-w-xl shadow-2xl rounded-xl overflow-hidden border-4 border-amber-200">
                    <iframe 
                        title="Mahi's Birthday Playlist"
                        style={{ borderRadius: '12px' }}
                        src={playlistEmbedUrl} 
                        width="100%" 
                        height="352" 
                        frameBorder="0" 
                        // Explicitly enable required permissions for embedding media
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                        loading="lazy"
                    >
                        {/* Placeholder for when the iframe fails to load */}
                        <div className='p-8 text-center bg-gray-100 h-full flex items-center justify-center'>
                             <p className='text-gray-500 italic'>
                                [Your Embedded Spotify/YouTube Player will load here]
                             </p>
                        </div>
                    </iframe> {/* <-- The iframe tag is now correctly closed */}
                </div>
            </div>
            
            <div className="text-center mt-12">
                <p className="text-2xl font-script text-pink-500">
                    "I love every song on this list, but especially the one you dedicated to me."
                </p>
            </div>
        </section>
    );
};

export default Playlist;