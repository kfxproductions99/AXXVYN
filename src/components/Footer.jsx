import React from 'react'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-black text-silver-100 overflow-hidden pt-20 pb-16 px-6 sm:px-8">
      {/* Subtle top ambient red gradient glow */}
      <div 
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-[radial-gradient(ellipse_at_top,rgba(139,0,0,0.18),transparent_70%)]" 
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* 1. Large Premium Rectangular Photo Card */}
        <div className="relative group">
          {/* Subtle Outer Glow & Gradient Border */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-white/20 via-axvyn-darkRed/40 to-white/5 animate-subtle-glow">
            {/* Card Inner with Rectangular Aspect Ratio */}
            <div className="relative w-64 sm:w-72 md:w-80 aspect-[3/4] rounded-[15px] overflow-hidden bg-space-900 border border-white/[0.08]">
              {/* Actual Photo of Khurram */}
              <img
                src="/khurram-profile.jpeg"
                alt="Khurram Shehzad"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />

              {/* Smooth, Slow, Elegant Shimmer / Light Sweep */}
              <div 
                className="pointer-events-none absolute inset-0 overflow-hidden" 
                aria-hidden="true"
              >
                <div className="absolute -inset-full w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent animate-photo-shimmer" />
              </div>

              {/* Bottom Depth Shadow & Subtle Vignette */}
              <div 
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" 
                aria-hidden="true"
              />

              {/* Clean Inner Border Highlight */}
              <div 
                className="pointer-events-none absolute inset-0 rounded-[15px] border border-white/[0.08]" 
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* 2. Developer Information */}
        <div className="mt-7 flex flex-col items-center">
          <h3 className="font-tactic-bold text-2xl sm:text-3xl text-silver-100 tracking-wide uppercase">
            Khurram Shehzad
          </h3>
          <p className="font-tactic-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-axvyn-mutedRed mt-1.5">
            Software Engineer & Full Stack Developer
          </p>
          <p className="font-tactic-italic text-sm sm:text-base text-silver-300 max-w-md mt-3 leading-relaxed">
            I build modern websites, applications, and digital experiences.
          </p>
        </div>

        {/* 3. KFX Productions Transparent Logo (No box, no background) */}
        <div className="mt-8 mb-3 flex items-center justify-center">
          <img
            src="/kfx-productions.png"
            alt="KFX Productions"
            className="w-48 sm:w-56 h-auto object-contain filter drop-shadow-[0_2px_15px_rgba(255,255,255,0.18)] hover:drop-shadow-[0_4px_25px_rgba(176,0,0,0.45)] transition-all duration-300"
            loading="lazy"
          />
        </div>

        {/* 4. KFX Message */}
        <div className="flex flex-col items-center">
          <span className="font-tactic-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-silver-100">
            Website Made by KFX Productions
          </span>
          <p className="font-tactic-italic text-xs sm:text-sm text-silver-400 mt-1 max-w-sm">
            Want a website or app like this? Contact KFX Productions.
          </p>
        </div>

        {/* 5. Large WhatsApp Icon & Prominent CTA */}
        <a
          href="https://wa.me/923355707010"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex flex-col items-center justify-center px-8 py-5 rounded-2xl bg-gradient-to-b from-[#0a180f]/80 to-[#040a06]/95 border border-[#25D366]/30 hover:border-[#25D366]/70 shadow-[0_10px_30px_rgba(0,0,0,0.85),0_0_25px_rgba(37,211,102,0.15)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.9),0_0_35px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer max-w-xs w-full sm:w-auto"
          aria-label="Contact Khurram Shehzad on WhatsApp: 03355707010"
        >
          {/* Large WhatsApp Icon */}
          <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 group-hover:bg-[#25D366]/20 transition-all duration-300 mb-2.5 shadow-[0_0_18px_rgba(37,211,102,0.25)]">
            <div className="absolute inset-0 rounded-full bg-[#25D366]/20 animate-ping opacity-25 pointer-events-none" />
            <svg 
              className="w-8 h-8 sm:w-9 sm:h-9 text-[#25D366] relative z-10 fill-current" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
          </div>

          {/* Direct Phone Number */}
          <span className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#25D366] transition-colors">
            03355707010
          </span>
          <span className="text-[10px] sm:text-xs font-tactic-bold tracking-[0.2em] uppercase text-silver-500 group-hover:text-emerald-400 mt-1 transition-colors">
            TAP TO CHAT ON WHATSAPP
          </span>
        </a>

      </div>
    </footer>
  )
}
