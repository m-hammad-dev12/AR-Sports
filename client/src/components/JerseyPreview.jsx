import React from 'react';

// Live 2D jersey preview for the custom kit designer.
// Replaces the old procedural "3D viewer" (box/cylinder shapes, no real
// model). Shows the chosen colourway, player name, squad number and sport
// as a flat design preview — the final artwork is always confirmed with
// the showroom on WhatsApp before production.
export default function JerseyPreview({ color, playerName, playerNumber, kitSport, size }) {
  const isLight = ['#F8FAFC', '#EAB308'].includes(color);
  const printColor = isLight ? '#111111' : '#FFFFFF';

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden bg-gradient-to-b from-[#1F1F1F] via-[#171717] to-[#0A0A0A] border border-gray-800 shadow-2xl flex items-center justify-center">
      <span className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs text-gray-200 font-bold">
        Live 2D Preview
      </span>
      <span className="absolute top-4 right-4 z-10 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[11px] text-gray-300 font-bold">
        {kitSport}
      </span>

      {/* Jersey shape: body + sleeves, coloured by the selected colourway */}
      <div className="relative w-56 sm:w-72 select-none" aria-label={`Jersey preview: ${playerName} number ${playerNumber}`}>
        {/* Left sleeve */}
        <div
          className="absolute -left-10 sm:-left-14 top-6 w-16 sm:w-20 h-24 sm:h-28 rounded-2xl rotate-[24deg]"
          style={{ backgroundColor: color }}
        />
        {/* Right sleeve */}
        <div
          className="absolute -right-10 sm:-right-14 top-6 w-16 sm:w-20 h-24 sm:h-28 rounded-2xl -rotate-[24deg]"
          style={{ backgroundColor: color }}
        />
        {/* Body */}
        <div
          className="relative mx-auto w-44 sm:w-56 rounded-t-[2rem] rounded-b-3xl px-4 pt-10 pb-8 text-center shadow-2xl"
          style={{ backgroundColor: color }}
        >
          {/* Collar */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-7 bg-black/25 rounded-b-full" />
          <div
            className="text-[10px] font-black uppercase tracking-widest"
            style={{ color: printColor, opacity: 0.75 }}
          >
            AR Sports
          </div>
          <div
            className="font-heading font-black leading-none mt-1 text-6xl sm:text-7xl"
            style={{ color: printColor }}
          >
            {playerNumber || '00'}
          </div>
          <div
            className="font-black tracking-widest text-base sm:text-lg mt-1 truncate"
            style={{ color: printColor }}
          >
            {(playerName || 'PLAYER').toUpperCase()}
          </div>
          <div
            className="text-[10px] font-bold uppercase tracking-wider mt-2"
            style={{ color: printColor, opacity: 0.75 }}
          >
            {kitSport} &bull; {size}
          </div>
        </div>
      </div>

      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] text-gray-400 font-medium bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
        Preview only — final artwork confirmed on WhatsApp
      </p>
    </div>
  );
}
