import { useState, useEffect } from 'react';
import { MapPin, Download } from 'lucide-react';
import { HERO_SLIDES } from '../data/portfolioData';

interface HeroProps {
  onDownloadCV: () => void;
}

export function Hero({ onDownloadCV }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-crossfade hero slideshow every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[640px] lg:min-h-[700px] flex items-start bg-[#0B1120] text-white"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out bg-gradient-to-br ${slide.bgClass} ${
            activeSlide === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Subtle Animated Topographic Grid Overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(6,182,212,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.12) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Subtle Technical SVG Graphics per Pillar */}
          {slide.id === 'surveying' && (
            <svg className="absolute right-0 top-0 h-full w-full opacity-25" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" fill="none">
              <g stroke="#10B981" strokeWidth="1.2">
                <path d="M100 650 Q400 420 700 500 T1200 320" />
                <path d="M50 580 Q350 350 680 430 T1200 240" />
                <path d="M0 510 Q320 280 650 360 T1200 170" />
              </g>
              {/* Stylized Total Station & Tripod */}
              <g transform="translate(820, 170)" stroke="#06B6D4" strokeWidth="2.5">
                <line x1="80" y1="150" x2="10" y2="530" />
                <line x1="80" y1="150" x2="80" y2="530" />
                <line x1="80" y1="150" x2="155" y2="530" />
                <rect x="42" y="60" width="76" height="90" rx="8" fill="#06B6D4" fillOpacity="0.18" />
                <circle cx="80" cy="100" r="24" />
                <circle cx="80" cy="100" r="10" fill="#10B981" />
                <line x1="80" y1="60" x2="80" y2="30" />
                <line x1="55" y1="30" x2="105" y2="30" />
              </g>
            </svg>
          )}

          {slide.id === 'remote-sensing' && (
            <svg className="absolute right-0 top-0 h-full w-full opacity-30" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" fill="none">
              <g transform="translate(650, 90)">
                {Array.from({ length: 12 }).map((_, r) =>
                  Array.from({ length: 10 }).map((__, c) => {
                    const colors = ['#10B981', '#06B6D4', '#059669', '#0891B2', '#34D399', '#22D3EE'];
                    const col = colors[(r * 3 + c * 5) % colors.length];
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={c * 48}
                        y={r * 48}
                        width="44"
                        height="44"
                        rx="4"
                        fill={col}
                        fillOpacity={0.14 + ((r + c) % 4) * 0.1}
                      />
                    );
                  })
                )}
              </g>
              <path d="M580 120 Q850 40 1120 260" stroke="#06B6D4" strokeDasharray="8 8" strokeWidth="2" />
              <circle cx="860" cy="92" r="9" fill="#10B981" />
            </svg>
          )}

          {slide.id === 'coding' && (
            <svg className="absolute right-0 top-0 h-full w-full opacity-25" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" fill="none">
              <g transform="translate(680, 120)">
                <rect x="0" y="0" width="460" height="580" rx="16" stroke="#06B6D4" strokeWidth="2" fill="#0B1120" fillOpacity="0.75" />
                <circle cx="28" cy="26" r="6" fill="#f87171" />
                <circle cx="50" cy="26" r="6" fill="#fbbf24" />
                <circle cx="72" cy="26" r="6" fill="#10B981" />
                <g fill="#22D3EE" fillOpacity="0.85" fontFamily="monospace" fontSize="14">
                  <text x="28" y="80">import {'{'} MapContainer {'}'} from 'react-leaflet';</text>
                  <text x="28" y="112">const model = 'RF + XGBoost Ensemble';</text>
                  <text x="28" y="144">export const PHSI = (epoch: Epoch) =&gt; {'{'}</text>
                  <text x="48" y="176">return fetchGeoJSON(`/api/phsi/${'{'}epoch{'}'}`);</text>
                  <text x="28" y="208">{'}'};</text>
                  <text x="28" y="254" fill="#10B981">// Spearman rho (2015): 0.9696</text>
                  <text x="28" y="284" fill="#67E8F9">// Nyeri County, Arc 1960 UTM 37S</text>
                  <text x="28" y="340" fill="#10B981">const epochs = ['1995', '2005', '2015', '2025'];</text>
                  <text x="28" y="372">layers.forEach(layer =&gt; layer.addTo(map));</text>
                  <text x="28" y="404" fill="#67E8F9">app.get('/api/cv', sendPdfResponse);</text>
                </g>
              </g>
            </svg>
          )}
        </div>
      ))}

      {/* Deep Command-Center Ambient Glow & Scrim */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/75 to-transparent" />

      {/* Semi-Transparent Portrait Slot on the Left Side */}
      <div className="pointer-events-none absolute top-0 left-0 z-[5] w-full max-w-md lg:max-w-lg h-full overflow-hidden">
        <div className="relative h-full w-full flex items-start justify-start">
          {/* Replace the SVG below with: <img src="/images/portrait.png" alt="Derick Omondi Mauwa" className="h-full w-auto object-cover object-top opacity-30 mix-blend-luminosity" /> */}
          <svg
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMin slice"
            className="h-full w-auto opacity-25 mix-blend-luminosity"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="portraitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="195" cy="175" r="82" fill="url(#portraitGrad)" />
            <path d="M40 600 C40 390 115 295 195 295 C275 295 350 390 350 600 Z" fill="url(#portraitGrad)" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0B1120]/30 to-[#0B1120]/90" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1120] to-transparent" />
        </div>
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
            Derick Omondi{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Mauwa
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300 leading-relaxed">
            Bridging Field Surveying, Earth Observation &amp; Full-Stack Web GIS — transforming raw spatial data into interactive decision-support platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#research-map"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:from-emerald-400 hover:to-cyan-400 transition-all"
            >
              <MapPin className="h-4 w-4" />
              Launch Research Map
            </a>
            <button
              onClick={onDownloadCV}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10 hover:border-cyan-400/60 transition-all cursor-pointer"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}