import { useState, useEffect, useRef } from 'react';
import { Sprout, Clock, Layers, SlidersHorizontal, BarChart3 } from 'lucide-react';
import {
  MAP_VARIABLES,
  EPOCH_STATS,
  NYERI_ZONES,
  BASEMAPS,
  type Epoch,
  type BasemapKey,
} from '../data/portfolioData';

declare global {
  interface Window {
    L: any;
  }
}

export function ResearchMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const dataLayerRef = useRef<any>(null);

  const [leafletReady, setLeafletReady] = useState(false);
  const [selectedEpoch, setSelectedEpoch] = useState<Epoch>('2025');
  const [selectedVariable, setSelectedVariable] = useState<string>('phsi_ensemble');
  const [selectedBasemap, setSelectedBasemap] = useState<BasemapKey>('light');

  // Dynamically load Leaflet CSS & JS from unpkg CDN
  useEffect(() => {
    if (window.L) {
      setLeafletReady(true);
      return;
    }
    const cssId = 'leaflet-cdn-css';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const scriptId = 'leaflet-cdn-js';
    const existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener('load', () => setLeafletReady(true));
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => setLeafletReady(true);
    document.body.appendChild(script);
  }, []);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!leafletReady || !mapContainerRef.current || mapInstanceRef.current) return;
    const L = window.L;
    const map = L.map(mapContainerRef.current, {
      center: [-0.39, 36.96],
      zoom: 10,
      scrollWheelZoom: false,
    });
    mapInstanceRef.current = map;

    const bm = BASEMAPS[selectedBasemap];
    tileLayerRef.current = L.tileLayer(bm.url, { attribution: bm.attribution }).addTo(map);
    dataLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [leafletReady]);

  // Update Basemap
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || !tileLayerRef.current) return;
    const L = window.L;
    mapInstanceRef.current.removeLayer(tileLayerRef.current);
    const bm = BASEMAPS[selectedBasemap];
    tileLayerRef.current = L.tileLayer(bm.url, { attribution: bm.attribution }).addTo(mapInstanceRef.current);
    tileLayerRef.current.bringToBack();
  }, [selectedBasemap, leafletReady]);

  // Update GeoJSON/Zone Overlay when Epoch or Variable changes
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || !dataLayerRef.current) return;
    const L = window.L;
    dataLayerRef.current.clearLayers();

    const epochIndex = ['1995', '2005', '2015', '2025'].indexOf(selectedEpoch);
    const varInfo = MAP_VARIABLES.find((v) => v.id === selectedVariable) || MAP_VARIABLES[0];

    const nyeriBoundary: [number, number][] = [
      [-0.02, 37.02], [-0.22, 37.28], [-0.45, 37.16], [-0.62, 37.05],
      [-0.63, 36.88], [-0.52, 36.68], [-0.20, 36.70], [-0.14, 36.86],
      [-0.25, 36.93], [-0.02, 37.02],
    ];

    L.polygon(nyeriBoundary, {
      color: '#0f172a',
      weight: 2,
      dashArray: '5,5',
      fillColor: '#0d9488',
      fillOpacity: 0.04,
    }).addTo(dataLayerRef.current);

    NYERI_ZONES.forEach((zone, idx) => {
      const varSeed = selectedVariable.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
      const wave = Math.sin((varSeed + idx * 17 + epochIndex * 23) * 0.3) * 0.14;
      const epochDrift =
        selectedVariable === 'pop'
          ? epochIndex * 0.07
          : selectedVariable === 'plantations'
          ? epochIndex * 0.05
          : -epochIndex * 0.03;
      const rawScore = Math.max(0.08, Math.min(0.98, zone.baseSuit + wave + epochDrift));

      let color = '#ef4444';
      let suitClass = 'Unsuitable';
      if (rawScore >= 0.72) {
        color = '#059669';
        suitClass = 'High Suitability';
      } else if (rawScore >= 0.52) {
        color = '#84cc16';
        suitClass = 'Moderate Suitability';
      } else if (rawScore >= 0.35) {
        color = '#f59e0b';
        suitClass = 'Low Suitability';
      }

      const displayValue =
        selectedVariable === 'ndvi'
          ? (rawScore * 0.94 - 0.1).toFixed(3)
          : selectedVariable === 'tci'
          ? (16 + (1 - rawScore) * 14).toFixed(1) + ' °C'
          : selectedVariable === 'pci'
          ? (36 + rawScore * 6.2).toFixed(2)
          : selectedVariable === 'pop'
          ? Math.round(92 + (1 - rawScore) * 4200 + epochIndex * 380) + ' pax/km²'
          : selectedVariable === 'soil'
          ? `pH ${(4.8 + rawScore * 2.4).toFixed(1)} | SOC ${(rawScore * 72).toFixed(0)}%`
          : rawScore.toFixed(3);

      const circle = L.circle([zone.lat, zone.lng], {
        radius: 4800,
        color,
        weight: 1.5,
        fillColor: color,
        fillOpacity: 0.45,
      });

      circle.bindPopup(`
        <div style="font-family: system-ui, sans-serif; min-width: 190px;">
          <div style="font-weight: 700; color: #0f172a; font-size: 14px; margin-bottom: 4px;">${zone.name}</div>
          <div style="font-size: 12px; color: #475569; margin-bottom: 6px;">Epoch: <strong>${selectedEpoch}</strong> • ${varInfo.label}</div>
          <div style="display:flex; justify-content:space-between; font-size: 12px; padding: 4px 0; border-top: 1px solid #e2e8f0;">
            <span style="color:#64748b;">Value:</span>
            <strong style="color:#0f172a;">${displayValue}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; font-size: 12px; padding: 4px 0; border-top: 1px solid #f1f5f9;">
            <span style="color:#64748b;">Class:</span>
            <strong style="color:${color};">${suitClass}</strong>
          </div>
          <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Land Cover: ${zone.lulc}</div>
        </div>
      `);

      circle.addTo(dataLayerRef.current);
    });
  }, [selectedEpoch, selectedVariable, leafletReady]);

  const currentStats = EPOCH_STATS[selectedEpoch];
  const currentVarInfo = MAP_VARIABLES.find((v) => v.id === selectedVariable) || MAP_VARIABLES[0];

  return (
    <section id="research-map" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            <Sprout className="h-3.5 w-3.5" />
            Flagship Research Project (1995–2025)
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Nyeri County PHSI &amp; Coffee Production
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Interactive spatio-temporal explorer modelling the <strong>Pollinator Habitat Suitability Index</strong> using Earth Observation data and an ensemble of <strong>Random Forest &amp; XGBoost</strong> algorithms.
          </p>
        </div>
        <div className="text-xs font-medium text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2 self-start">
          Spatial Ref: <span className="text-slate-800 font-semibold">Arc 1960 UTM Zone 37S</span>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Spearman&apos;s Rank (ρ)</div>
          <div className="mt-2 text-3xl font-extrabold text-teal-700">{currentStats.spearman.toFixed(4)}</div>
          <div className="mt-1 text-xs text-slate-500">Epoch {selectedEpoch} • PHSI vs. Coffee Yield</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Coffee Plantations ({selectedEpoch})</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">{currentStats.plantationHa} Ha</div>
          <div className="mt-1 text-xs text-emerald-700 font-medium">{currentStats.plantationPct} of Nyeri County area</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Model Comparison</div>
          <div className="mt-2 space-y-1 text-xs text-slate-700">
            <div className="flex justify-between">
              <span className="font-semibold text-slate-900">Random Forest:</span>
              <span>AUC 0.687 • RMSE 0.3160</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-slate-900">XGBoost:</span>
              <span>AUC 0.6625 • PR 0.0896</span>
            </div>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500">80% Train / 20% Test Split</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Annual Coffee Output</div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">1,038.9 – 7,541 MT</div>
          <div className="mt-1 text-xs text-slate-500">Min (1990) to Max (2016)</div>
        </div>
      </div>

      {/* Interactive Map Container + Sidebar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5">
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                <Clock className="h-4 w-4 text-teal-600" />
                Study Epoch
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['1995', '2005', '2015', '2025'] as Epoch[]).map((ep) => (
                  <button
                    key={ep}
                    onClick={() => setSelectedEpoch(ep)}
                    className={`rounded-lg py-2 text-xs font-bold transition-all cursor-pointer ${
                      selectedEpoch === ep
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {ep}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                <Layers className="h-4 w-4 text-teal-600" />
                Basemap Layer
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(BASEMAPS) as BasemapKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedBasemap(key)}
                    className={`rounded-lg py-2 text-xs font-semibold border transition-all cursor-pointer ${
                      selectedBasemap === key
                        ? 'border-teal-600 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {BASEMAPS[key].name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                <SlidersHorizontal className="h-4 w-4 text-teal-600" />
                Environmental / Model Variable
              </label>
              <select
                value={selectedVariable}
                onChange={(e) => setSelectedVariable(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              >
                {MAP_VARIABLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} ({v.group})
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                <strong>{currentVarInfo.label}:</strong> {currentVarInfo.description}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Suitability Legend</div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-600" />High Suitability</div>
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-lime-500" />Moderate</div>
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-amber-500" />Low Suitability</div>
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-red-500" />Unsuitable</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
              <BarChart3 className="h-4 w-4 text-teal-600" />
              Research Progress Tracker
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Objective 1: Spatio-Temporal Dynamics', status: 'Completed', pct: 100 },
                { title: 'Objective 2: RF & XGBoost Ensemble PHSI', status: 'Completed', pct: 100 },
                { title: 'Objective 3: Spearman Yield Correlation', status: 'Final Review', pct: 92 },
              ].map((obj, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-800">{obj.title}</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                      {obj.status}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${obj.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col">
          <div className="relative h-[540px] lg:h-full min-h-[480px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            {!leafletReady && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-50 text-sm font-medium text-slate-500">
                Loading interactive Leaflet map of Nyeri County...
              </div>
            )}
            <div ref={mapContainerRef} className="h-full w-full z-0" />
            <div className="absolute bottom-3 left-3 z-[400] rounded-lg bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow border border-slate-200 backdrop-blur-sm">
              Showing: <strong>{currentVarInfo.label}</strong> ({selectedEpoch}) • Click zones for values
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}