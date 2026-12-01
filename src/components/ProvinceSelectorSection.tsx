import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Clock,
  Droplets,
  MapPin,
  Search,
  Thermometer,
  Waves,
} from 'lucide-react';
import {
  BASE_MONTHLY_NORMALS,
  BATANGAS_CITIES,
  EnsoPhase,
  LUZON_PROVINCES,
  LuzonProvince,
  ProvinceMetrics,
  getPagasaHeatBadge,
} from '../data/climateData';

interface ProvinceSelectorSectionProps {
  selectedProvince: LuzonProvince;
  selectedBatangasCity: string;
  monthIndex: number;
  enso: EnsoPhase;
  metrics: ProvinceMetrics;
  onSelectProvince: (name: string) => void;
  onSelectBatangasCity: (city: string) => void;
  onSelectMonth: (idx: number) => void;
  onSelectEnso: (enso: EnsoPhase) => void;
}

export const ProvinceSelectorSection: React.FC<ProvinceSelectorSectionProps> = ({
  selectedProvince,
  selectedBatangasCity,
  monthIndex,
  enso,
  metrics,
  onSelectProvince,
  onSelectBatangasCity,
  onSelectMonth,
  onSelectEnso,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownContainerRef = useRef<HTMLDivElement>(null);

  const isBatangas = selectedProvince.name === 'Batangas';
  const featuredProvinces = LUZON_PROVINCES.filter((p) => p.featured);

  const filteredProvinces = LUZON_PROVINCES.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.climateType.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const heatBadge = getPagasaHeatBadge(metrics.estHeatIndex);
  const rainPct = (metrics.pRainyDay * 100).toFixed(1);
  const sunnyPct = (metrics.pSunnyDay * 100).toFixed(1);

  return (
    <section
      id="province-selector-section"
      className="bg-[#0f172a] border border-slate-800 rounded-xl p-5 sm:p-7"
    >
      {/* Hero / Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono text-sky-400 font-semibold">01.</span>
            <span>PAGASA-DOST Climatological Model</span>
            <span aria-hidden="true">·</span>
            <span>1991–2020 Normals</span>
            <span aria-hidden="true">·</span>
            <span>{selectedProvince.station}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Luzon Climate &amp; Weather Probability Analytics
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Select any of the 22 Luzon provinces, target month, and ENSO climate phase to compute
            seasonal outlook probabilities, joint weather coupling, and local Batangas heat index risk.
          </p>
        </div>
      </div>

      {/* Quick-Select Province Filter Bar */}
      <div className="pt-5 pb-5 border-b border-slate-800/80">
        <span className="block text-xs font-medium text-slate-400 mb-2.5">
          Quick-Select Luzon Provinces
        </span>
        <div className="flex flex-wrap gap-2">
          {featuredProvinces.map((prov) => {
            const active = prov.name === selectedProvince.name;
            return (
              <button
                key={prov.name}
                type="button"
                onClick={() => onSelectProvince(prov.name)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  active
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                {prov.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Selectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-5">
        {/* Searchable Luzon Province Selector */}
        <div className="md:col-span-4 relative" ref={dropdownContainerRef}>
          <label
            htmlFor="provinceSearchInput"
            className="block text-xs font-semibold text-slate-300 mb-2"
          >
            Luzon Province (22 Provinces)
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-sky-400 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="provinceSearchInput"
              type="text"
              autoComplete="off"
              value={dropdownOpen ? searchQuery : selectedProvince.name}
              placeholder="Search province (e.g. Batangas, Benguet)..."
              onFocus={() => {
                setSearchQuery('');
                setDropdownOpen(true);
              }}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setDropdownOpen(true);
              }}
              className="w-full pl-10 pr-10 py-2.5 bg-[#070d19] border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-lg text-sm text-white placeholder-slate-500 outline-none transition-colors"
            />
            <button
              type="button"
              aria-label="Toggle province list"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-white cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {dropdownOpen && (
            <div className="absolute z-30 mt-1.5 w-full max-h-72 overflow-y-auto bg-[#0b1220] border border-slate-700 rounded-lg shadow-2xl divide-y divide-slate-800/70">
              {filteredProvinces.length === 0 ? (
                <div className="px-4 py-3 text-xs text-slate-400">
                  No Luzon province matches &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                filteredProvinces.map((prov) => {
                  const isCurrent = prov.name === selectedProvince.name;
                  return (
                    <button
                      key={prov.name}
                      type="button"
                      onClick={() => {
                        onSelectProvince(prov.name);
                        setDropdownOpen(false);
                        setSearchQuery('');
                      }}
                      className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-800 transition-colors cursor-pointer ${
                        isCurrent ? 'bg-sky-500/15' : ''
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{prov.name}</div>
                        <div className="text-xs text-slate-400">{prov.region}</div>
                      </div>
                      <span className="text-xs font-mono text-cyan-300 shrink-0">
                        {prov.climateType}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}

          <div className="text-xs text-slate-400 mt-1.5 flex items-center justify-between gap-2">
            <span className="truncate">{selectedProvince.region}</span>
            <span className="text-cyan-300 font-medium shrink-0">
              PAGASA {selectedProvince.climateType}
            </span>
          </div>
        </div>

        {/* Climatological Month Selector */}
        <div className="md:col-span-4">
          <label
            htmlFor="monthSelect"
            className="block text-xs font-semibold text-slate-300 mb-2"
          >
            Target Month &amp; Season
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-cyan-400 pointer-events-none">
              <Calendar className="w-4 h-4" />
            </span>
            <select
              id="monthSelect"
              value={monthIndex}
              onChange={(e) => onSelectMonth(Number(e.target.value))}
              className="w-full pl-10 pr-9 py-2.5 bg-[#070d19] border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-lg text-sm text-white outline-none transition-colors appearance-none cursor-pointer"
            >
              {BASE_MONTHLY_NORMALS.map((m, idx) => (
                <option key={m.month} value={idx}>
                  {m.month} — {m.season.split('(')[0].trim()}
                </option>
              ))}
            </select>
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 pointer-events-none">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
          <p className="text-xs text-cyan-300 mt-1.5 font-medium truncate">{metrics.season}</p>
        </div>

        {/* ENSO Climate Phase Selector */}
        <div className="md:col-span-4">
          <label
            htmlFor="ensoSelect"
            className="block text-xs font-semibold text-slate-300 mb-2"
          >
            PAGASA ENSO Advisory State
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-amber-400 pointer-events-none">
              <Waves className="w-4 h-4" />
            </span>
            <select
              id="ensoSelect"
              value={enso}
              onChange={(e) => onSelectEnso(e.target.value as EnsoPhase)}
              className="w-full pl-10 pr-9 py-2.5 bg-[#070d19] border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-lg text-sm text-white outline-none transition-colors appearance-none cursor-pointer"
            >
              <option value="neutral">ENSO-Neutral (Historical Baseline)</option>
              <option value="elnino">El Niño Advisory (Warm / Dry Anomaly)</option>
              <option value="lanina">La Niña Advisory (Cool / Wet Anomaly)</option>
            </select>
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 pointer-events-none">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Modulates rainfall &amp; thermal anomaly probabilities
          </p>
        </div>
      </div>

      {/* Batangas Province Granular Mode */}
      {isBatangas && (
        <div className="mt-5 pt-5 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <div className="text-xs font-semibold text-sky-300">
                Batangas Province Granular Mode
              </div>
              <p className="text-xs text-slate-400">
                Select any of 19 component cities &amp; municipalities for elevation &amp; coastal microclimate calibration.
              </p>
            </div>
          </div>

          <div className="w-full md:w-80 relative shrink-0">
            <select
              aria-label="Select Batangas city or municipality"
              value={selectedBatangasCity}
              onChange={(e) => onSelectBatangasCity(e.target.value)}
              className="w-full pl-3.5 pr-9 py-2.5 bg-[#070d19] border border-sky-500/40 focus:border-sky-400 rounded-lg text-xs sm:text-sm font-semibold text-white outline-none appearance-none cursor-pointer"
            >
              {BATANGAS_CITIES.map((city) => {
                const rankSuffix = city.rank
                  ? ` (#${city.rank} Hottest · ${city.peakHI})`
                  : ` (${city.elevation}m ASL)`;
                return (
                  <option key={city.name} value={city.name}>
                    {city.name} [{city.type}]{rankSuffix}
                  </option>
                );
              })}
            </select>
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sky-400 pointer-events-none">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>
      )}

      {/* 4-Column Provincial Weather Snapshot Strip */}
      <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 1. Expected Rainfall Window */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>Expected Rainfall Window</span>
          </div>
          <div className="text-sm font-bold text-cyan-300">{metrics.rainWindow}</div>
          <div className="text-xs text-slate-400 tabular-nums font-mono">
            Norm: {metrics.estRainMm.toFixed(1)} mm · {metrics.estRainyDays} rainy days
          </div>
        </div>

        {/* 2. Rain vs Sunny Outlook */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Droplets className="w-3.5 h-3.5 text-sky-400" />
            <span>Rain vs. Sunny Outlook</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold font-mono tabular-nums">
            <span className="text-sky-400">Rain {rainPct}%</span>
            <span className="text-amber-400">Sunny {sunnyPct}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden flex">
            <div
              className="bg-sky-400 h-full transition-all duration-300"
              style={{ width: `${rainPct}%` }}
            />
            <div
              className="bg-amber-400 h-full transition-all duration-300"
              style={{ width: `${sunnyPct}%` }}
            />
          </div>
        </div>

        {/* 3. Thermal & Heat Index */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Thermometer className="w-3.5 h-3.5 text-amber-400" />
            <span>Mean Max &amp; Heat Index</span>
          </div>
          <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
            <span className="text-base font-bold text-white">
              {metrics.estMaxTemp.toFixed(1)}°C
            </span>
            <span className="text-xs text-slate-400">
              HI <strong className="text-amber-400">{metrics.estHeatIndex.toFixed(1)}°C</strong>
            </span>
          </div>
          <div className={`text-xs font-semibold ${heatBadge.classes}`}>{heatBadge.label}</div>
        </div>

        {/* 4. PAGASA Climate Classification */}
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-400">
            PAGASA Climate Classification
          </div>
          <div className="text-sm font-bold text-white">
            {selectedProvince.climateType} Climate
          </div>
          <p className="text-xs text-slate-400 leading-snug">{selectedProvince.climateDesc}</p>
        </div>
      </div>
    </section>
  );
};
