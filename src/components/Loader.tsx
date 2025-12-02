// // ApertureLoader.js
// import React from 'react';

// // Define the initial rotation and delay for the 7 aperture blades
// const bladeSettings = [
//   { rotation: 0, delay: 0 },
//   { rotation: 51.4, delay: 0.1 },
//   { rotation: 102.8, delay: 0.2 },
//   { rotation: 154.2, delay: 0.3 },
//   { rotation: 205.6, delay: 0.4 },
//   { rotation: 257, delay: 0.5 },
//   { rotation: 308.4, delay: 0.6 },
// ];

// /**
//  * A professional photography-themed loader component.
//  * @param {boolean} isLoading - Controls the visibility of the loader.
//  */
// const ApertureLoader = ({ isLoading }: any) => {
//   if (!isLoading) return null;

//   return (
//     // Loader Container: Fixed overlay with a dark background
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-85">
      
//       {/* Aperture Main Container */}
//       <div className="relative w-24 h-24 rounded-full overflow-hidden">
        
//         {/* Render the 7 Aperture Blades */}
//         {bladeSettings.map((blade, index) => (
//           <div
//             key={index}
//             className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-gray-200 origin-[0_100%] animate-aperture"
//             style={{
//               // Apply the initial rotation and animation delay
//               transform: `rotate(${blade.rotation}deg) skewX(-15deg)`,
//               animationDelay: `${blade.delay}s`,
//             }}
//           ></div>
//         ))}

//         {/* Center Glow Effect */}
//         <div 
//             className="absolute top-1/2 left-1/2 w-1/2 h-1/2 rounded-full shadow-[0_0_15px_5px_rgba(255,215,0,0.7)] animate-pulse-glow"
//             style={{ 
//                 // Custom style to center the glow perfectly
//                 transform: 'translate(-50%, -50%)',
//             }}
//         ></div>

//       </div>
//     </div>
//   );
// };

// export default ApertureLoader;

// FilmStripLoader.js
// import React from 'react';

// const FilmStripLoader = ({ isLoading }) => {
//   if (!isLoading) return null;

//   // Function to create the alternating film strip elements
//   const createStrip = (count, direction) => (
//     <div className={`absolute inset-0 ${direction === 'normal' ? 'animate-film' : 'animate-film-reverse'}`}>
//       {[...Array(count * 2)].map((_, i) => (
//         <div key={i} className={`h-1/2 ${i % 2 === 0 ? 'bg-black' : 'bg-white'}`}></div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-90">
//       <div className="relative w-20 h-20 overflow-hidden border-4 border-gray-600 rounded-lg">
        
//         {/* Film Strip 1: Scrolling Down */}
//         <div className="absolute inset-0 w-1/2 overflow-hidden">
//           {createStrip(4, 'normal')}
//         </div>

//         {/* Separator Line */}
//         <div className="absolute inset-0 left-1/2 w-[2px] bg-gray-600 transform -translate-x-1/2"></div>
        
//         {/* Film Strip 2: Scrolling Up (Reverse) */}
//         <div className="absolute inset-0 right-0 w-1/2 overflow-hidden">
//           {/* Note: Added margin to slightly offset the start of the reverse strip for better visual flow */}
//           <div className="mt-[-50%]" style={{ height: '200%' }}> 
//             {createStrip(4, 'reverse')}
//           </div>
//         </div>

//         {/* Text/Icon Overlay */}
//         <div className="absolute inset-0 flex items-center justify-center text-white text-xl font-bold">
//             R/L
//         </div>

//       </div>
//     </div>
//   );
// };

// export default FilmStripLoader;


// CameraFlashLoader.js
import React from 'react';

const CameraFlashLoader = ({ isLoading }: any) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900 bg-opacity-95">
      
      {/* Outer Housing (mimics camera body) */}
      <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-gray-800 border-4 border-gray-600 shadow-xl">

        {/* Charging Indicator (Pulsing Light) */}
        <div 
          className="w-4 h-4 rounded-full bg-red-500 animate-charge" 
          aria-label="Flash charging indicator"
        ></div>

        {/* Flash Burst Effect (Occasional Bright Flash) */}
        <div 
          className="absolute inset-0 rounded-full bg-white opacity-0 animate-burst"
          aria-label="Camera flash burst"
        ></div>
        
        {/* Optional: Simple Text Label */}
        <p className="absolute bottom-[-2rem] text-sm text-gray-300">
            Loading...
        </p>

      </div>
    </div>
  );
};

export default CameraFlashLoader;