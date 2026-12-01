import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BarChart3, Flame, Mountain } from 'lucide-react';
import {
  BATANGAS_CITIES,
  EnsoPhase,
  LUZON_PROVINCES,
  SortMetric,
  computeProvinceMetrics,
} from '../data/climateData';

interface ComparisonAndTierListProps {
  selectedProvinceName: string;
  selectedBatangasCity: string;
  monthIndex: number;
  enso: EnsoPhase;
  sortMetric: SortMetric;
  onChangeSortMetric: (metric: SortMetric) => void;
  onSelectProvince: (name: string) => void;
  onSelectBatangasLocality: (cityName: string) => void;
}

export const ComparisonAndTierList: React.FC<ComparisonAndTierListProps> = ({
  selectedProvinceName,
  selectedBatangasCity,
  monthIndex,
  enso,
  sortMetric,
  onChangeSortMetric,
  onSelectProvince,
  onSelectBatangasLocality,
}) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'tiers'>('comparison');

  const sortedProvinces = useMemo(() => {
    const rows = LUZON_PROVINCES.map((prov) => ({
      prov,
      m: computeProvinceMetrics(prov, monthIndex, enso, null),
    }));

    rows.sort((a, b) => {
      if (sortMetric === 'belowRain') return b.m.pBelowNormalRain - a.m.pBelowNormalRain;
      if (sortMetric === 'aboveTemp') return b.m.pAboveNormalTemp - a.m.pAboveNormalTemp;
      if (sortMetric === 'heatIndex') return b.m.estHeatIndex - a.m.estHeatIndex;
      return b.m.pDrought - a.m.pDrought;
    });

    return rows;
  }, [monthIndex, enso, sortMetric]);

  const top10Localities = useMemo(
    () =>
      BATANGAS_CITIES.filter((c) => c.rank !== null).sort(
        (a, b) => (a.rank ?? 99) - (b.rank ?? 99)
      ),
    []
  );

  const tierS = top10Localities.filter((c) => c.tier === 'S');
  const tierA = top10Localities.filter((c) => c.tier === 'A');
  const tierB = top10Localities.filter((c) => c.tier === 'B');

  const scrollToTopSelector = () => {
    const el = document.getElementById('province-selector-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="comparison-tier-list"
      className="bg-[#0f172a] border border-slate-800 rounded-xl p-5 sm:p-7"
    >
      {/* Header & View Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <span className="font-mono text-rose-400 font-semibold">05.</span>
            <span>Regional Benchmarking &amp; Local Microclimates</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Province Risk Comparison &amp; Batangas Thermal Tier List
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Compare calculated climate risk probabilities across 22 Luzon provinces or inspect the
            Top 10 Hottest Localities in Batangas.
          </p>
        </div>

        {/* Segmented Control */}
        <div
          role="tablist"
          aria-label="Comparison view switcher"
          className="inline-flex p-1 bg-[#070d19] border border-slate-800 rounded-lg self-start lg:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'comparison'}
            onClick={() => setActiveTab('comparison')}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'comparison'
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Luzon Province Comparison</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tiers'}
            onClick={() => setActiveTab('tiers')}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'tiers'
                ? 'bg-rose-500 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Top 10 Hottest Batangas Tiers</span>
          </button>
        </div>
      </div>

      {/* PANEL A: Luzon Multi-Province Comparison */}
      {activeTab === 'comparison' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400 mr-1">Sort by:</span>
              {(
                [
                  { id: 'drought', label: 'Drought Risk %' },
                  { id: 'belowRain', label: 'Below-Normal Rain %' },
                  { id: 'aboveTemp', label: 'Above-Normal Temp %' },
                  { id: 'heatIndex', label: 'Peak Heat Index (°C)' },
                ] as { id: SortMetric; label: string }[]
              ).map((btn) => {
                const isActive = sortMetric === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => onChangeSortMetric(btn.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-slate-400">
              Click any province row to load it in all calculators
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#070d19] border-b border-slate-800 text-slate-400 text-xs font-semibold">
                  <th className="py-3 px-4">Rank &amp; Province</th>
                  <th className="py-3 px-3">Climate Type</th>
                  <th className="py-3 px-3 text-right">Below-Normal Rain</th>
                  <th className="py-3 px-3 text-right">Above-Normal Temp</th>
                  <th className="py-3 px-3">Drought Risk</th>
                  <th className="py-3 px-3 text-right">Heat Index</th>
                  <th className="py-3 px-4">Peak Rain Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {sortedProvinces.map(({ prov, m }, idx) => {
                  const isSelected = prov.name === selectedProvinceName;
                  const belowPct = (m.pBelowNormalRain * 100).toFixed(1);
                  const aboveTempPct = (m.pAboveNormalTemp * 100).toFixed(1);
                  const droughtPct = (m.pDrought * 100).toFixed(1);

                  return (
                    <tr
                      key={prov.name}
                      onClick={() => {
                        onSelectProvince(prov.name);
                        scrollToTopSelector();
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-sky-500/15 hover:bg-sky-500/20'
                          : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <span className="w-6 text-right font-mono tabular-nums text-xs text-slate-400 font-semibold shrink-0">
                            {idx + 1}.
                          </span>
                          <div>
                            <div className="font-semibold text-white flex items-center gap-2">
                              <span>{prov.name}</span>
                              {isSelected && (
                                <span className="text-[11px] font-semibold text-sky-400">
                                  · Active
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-slate-400">{prov.region}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-cyan-300 whitespace-nowrap">
                        {prov.climateType}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-sky-300">
                        {belowPct}%
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-amber-300">
                        {aboveTempPct}%
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono tabular-nums font-semibold text-rose-300 w-12 text-right">
                            {droughtPct}%
                          </span>
                          <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden hidden sm:block">
                            <div
                              className="h-full bg-rose-400"
                              style={{ width: `${droughtPct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-white">
                        {m.estHeatIndex.toFixed(1)}°C
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-300 whitespace-nowrap">
                        {m.rainWindow.split('(')[0].trim()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* PANEL B: Top 10 Hottest Cities & Municipalities in Batangas Tier List */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
            <p>
              Ranking the <strong className="text-white">Top 10 Hottest Localities in Batangas</strong>{' '}
              by peak dry-season Heat Index. Click any locality to inspect its metrics.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
              <span className="text-rose-400 font-semibold">S-Tier: 41–44°C+</span>
              <span aria-hidden="true">·</span>
              <span className="text-orange-400 font-semibold">A-Tier: 38–41°C</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300 font-semibold">B-Tier: 36–38°C</span>
            </div>
          </div>

          {/* Tier Rows */}
          <div className="space-y-4">
            {/* S-TIER */}
            <div className="flex flex-col md:flex-row rounded-lg overflow-hidden border border-rose-500/30 bg-[#070d19]">
              <div className="md:w-44 bg-gradient-to-br from-rose-600 to-red-700 p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center shrink-0">
                <div>
                  <span className="text-2xl font-extrabold text-white tracking-tight block">
                    S-TIER
                  </span>
                  <span className="text-xs font-semibold text-rose-100 block">Extreme Heat</span>
                </div>
                <span className="text-xs font-mono text-white/90 mt-0 md:mt-1.5">
                  41°C – 44°C+ HI
                </span>
              </div>
              <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tierS.map((loc) => {
                  const active =
                    selectedProvinceName === 'Batangas' && selectedBatangasCity === loc.name;
                  return (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => {
                        onSelectBatangasLocality(loc.name);
                        scrollToTopSelector();
                      }}
                      className={`text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between gap-2 cursor-pointer group ${
                        active
                          ? 'bg-rose-500/15 border-rose-400/60'
                          : 'bg-[#0f172a] border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-rose-400">
                              #{loc.rank}
                            </span>
                            <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                              {loc.name}
                            </h4>
                          </div>
                          <span className="text-xs text-slate-400 block mt-0.5">
                            {loc.type} · {loc.elevation}m
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-400 shrink-0">
                          {loc.peakHI}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-snug">{loc.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* A-TIER */}
            <div className="flex flex-col md:flex-row rounded-lg overflow-hidden border border-orange-500/30 bg-[#070d19]">
              <div className="md:w-44 bg-gradient-to-br from-orange-500 to-amber-600 p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center shrink-0">
                <div>
                  <span className="text-2xl font-extrabold text-white tracking-tight block">
                    A-TIER
                  </span>
                  <span className="text-xs font-semibold text-orange-100 block">High Heat</span>
                </div>
                <span className="text-xs font-mono text-white/90 mt-0 md:mt-1.5">
                  38°C – 41°C HI
                </span>
              </div>
              <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {tierA.map((loc) => {
                  const active =
                    selectedProvinceName === 'Batangas' && selectedBatangasCity === loc.name;
                  return (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => {
                        onSelectBatangasLocality(loc.name);
                        scrollToTopSelector();
                      }}
                      className={`text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between gap-2 cursor-pointer group ${
                        active
                          ? 'bg-orange-500/15 border-orange-400/60'
                          : 'bg-[#0f172a] border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-orange-400">
                              #{loc.rank}
                            </span>
                            <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                              {loc.name}
                            </h4>
                          </div>
                          <span className="text-xs text-slate-400 block mt-0.5">
                            {loc.type} · {loc.elevation}m
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-400 shrink-0">
                          {loc.peakHI}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-snug">{loc.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B-TIER */}
            <div className="flex flex-col md:flex-row rounded-lg overflow-hidden border border-amber-500/30 bg-[#070d19]">
              <div className="md:w-44 bg-gradient-to-br from-amber-400 to-yellow-500 p-4 flex flex-row md:flex-col items-center justify-between md:justify-center text-center shrink-0">
                <div>
                  <span className="text-2xl font-extrabold text-slate-950 tracking-tight block">
                    B-TIER
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block">Warm Inland</span>
                </div>
                <span className="text-xs font-mono text-slate-950 font-semibold mt-0 md:mt-1.5">
                  36°C – 38°C HI
                </span>
              </div>
              <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tierB.map((loc) => {
                  const active =
                    selectedProvinceName === 'Batangas' && selectedBatangasCity === loc.name;
                  return (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => {
                        onSelectBatangasLocality(loc.name);
                        scrollToTopSelector();
                      }}
                      className={`text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between gap-2 cursor-pointer group ${
                        active
                          ? 'bg-amber-500/15 border-amber-400/60'
                          : 'bg-[#0f172a] border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-amber-300">
                              #{loc.rank}
                            </span>
                            <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                              {loc.name}
                            </h4>
                          </div>
                          <span className="text-xs text-slate-400 block mt-0.5">
                            {loc.type} · {loc.elevation}m
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-400 shrink-0">
                          {loc.peakHI}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-snug">{loc.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Upland Cooling Callout */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Mountain className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  Why are Lipa City &amp; Mataasnakahoy cooler than the Top 10?
                </h4>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed max-w-3xl">
                  Due to elevation cooling (~6.5°C per 1,000m), upland{' '}
                  <strong className="text-cyan-300">Lipa City (~312m ASL)</strong> and{' '}
                  <strong className="text-cyan-300">Mataasnakahoy (~378m ASL)</strong> stay
                  2.0°C–3.5°C cooler than coastal ports like Batangas City and Nasugbu.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectBatangasLocality('Lipa City');
                scrollToTopSelector();
              }}
              className="px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Load Lipa City</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
