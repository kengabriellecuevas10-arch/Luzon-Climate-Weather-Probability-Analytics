import React from 'react';
import { ChevronDown } from 'lucide-react';
import {
  ClimateEventKey,
  EnsoPhase,
  ProvinceMetrics,
  getConditionalLikelihood,
} from '../data/climateData';

interface ProbabilityCalculatorsProps {
  displayLocationName: string;
  metrics: ProvinceMetrics;
  enso: EnsoPhase;
  monthIndex: number;
  singleEvent: ClimateEventKey;
  combEventA: ClimateEventKey;
  combEventB: ClimateEventKey;
  onChangeSingleEvent: (e: ClimateEventKey) => void;
  onChangeCombEventA: (e: ClimateEventKey) => void;
  onChangeCombEventB: (e: ClimateEventKey) => void;
}

const SINGLE_EVENT_OPTIONS: {
  key: ClimateEventKey;
  optionLabel: string;
  shortLabel: string;
  colorClass: string;
}[] = [
  {
    key: 'below_normal_rain',
    optionLabel: 'Below-Normal Rainfall (<80% of PAGASA Normal)',
    shortLabel: 'Below-Normal Rainfall',
    colorClass: 'from-cyan-500 to-sky-400',
  },
  {
    key: 'above_normal_temp',
    optionLabel: 'Above-Normal Temperature (>+0.8°C Anomaly)',
    shortLabel: 'Above-Normal Temperature',
    colorClass: 'from-amber-500 to-orange-400',
  },
  {
    key: 'drought_dry_spell',
    optionLabel: 'Drought / Agricultural Dry Spell Risk',
    shortLabel: 'Drought / Agricultural Dry Spell',
    colorClass: 'from-rose-500 to-amber-500',
  },
  {
    key: 'rainy_wet_day',
    optionLabel: 'Rainy / Measurable Precipitation Day (≥1.0 mm)',
    shortLabel: 'Rainy / Precipitation Day',
    colorClass: 'from-sky-600 to-cyan-400',
  },
  {
    key: 'sunny_clear_day',
    optionLabel: 'Sunny / Predominantly Dry Day',
    shortLabel: 'Sunny / Predominantly Dry Day',
    colorClass: 'from-yellow-400 to-amber-400',
  },
];

const COMBINED_LABELS: Record<string, string> = {
  below_normal_rain: 'Below-Normal Rainfall',
  above_normal_temp: 'Above-Normal Temperature',
  drought_dry_spell: 'Drought / Dry Spell',
  rainy_wet_day: 'Rainy / Wet Day',
  sunny_clear_day: 'Sunny / Clear Day',
  high_humidity: 'High Humidity (>80%)',
};

export const ProbabilityCalculators: React.FC<ProbabilityCalculatorsProps> = ({
  displayLocationName,
  metrics,
  enso,
  monthIndex,
  singleEvent,
  combEventA,
  combEventB,
  onChangeSingleEvent,
  onChangeCombEventA,
  onChangeCombEventB,
}) => {
  const singleProbMap: Record<string, number> = {
    below_normal_rain: metrics.pBelowNormalRain,
    above_normal_temp: metrics.pAboveNormalTemp,
    drought_dry_spell: metrics.pDrought,
    rainy_wet_day: metrics.pRainyDay,
    sunny_clear_day: metrics.pSunnyDay,
  };

  const activeSingleMeta =
    SINGLE_EVENT_OPTIONS.find((item) => item.key === singleEvent) || SINGLE_EVENT_OPTIONS[0];
  const activeProb = singleProbMap[activeSingleMeta.key] ?? metrics.pBelowNormalRain;
  const singlePct = (activeProb * 100).toFixed(1);
  const compPct = ((1 - activeProb) * 100).toFixed(1);
  const analogYears = Math.max(1, Math.round(activeProb * 30));

  // Combined event calculations
  const combRes = getConditionalLikelihood(combEventB, combEventA, metrics, enso, monthIndex);
  const jointPct = (combRes.pJoint * 100).toFixed(1);
  const indepPct = (combRes.pA * combRes.pB * 100).toFixed(1);

  return (
    <section
      id="probability-calculators"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* 02. Single Event Probability Calculator P(E) */}
      <div className="lg:col-span-6 bg-[#0f172a] border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <span className="font-mono text-cyan-400 font-semibold">02.</span>
                <span>Single Climate Event</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-cyan-300">P(E) = n(E) / N</span>
              </div>
              <h2 className="text-lg font-bold text-white">Event Probability Calculator</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Target locality: <strong className="text-slate-200">{displayLocationName}</strong>
              </p>
            </div>
            <span className="font-mono text-xs text-cyan-300 font-semibold shrink-0 pt-1">
              P(E)
            </span>
          </div>

          {/* Event Selector */}
          <div className="mb-5">
            <label
              htmlFor="singleEventSelect"
              className="block text-xs font-semibold text-slate-300 mb-2"
            >
              Select Climate Event (E)
            </label>
            <div className="relative">
              <select
                id="singleEventSelect"
                value={singleEvent}
                onChange={(e) => onChangeSingleEvent(e.target.value as ClimateEventKey)}
                className="w-full pl-3.5 pr-9 py-2.5 bg-[#070d19] border border-slate-700 focus:border-cyan-500 rounded-lg text-sm text-white outline-none appearance-none cursor-pointer"
              >
                {SINGLE_EVENT_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.optionLabel}
                  </option>
                ))}
              </select>
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 pointer-events-none">
                <ChevronDown className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Primary Readout */}
          <div className="py-4 border-y border-slate-800/80 mb-5">
            <div className="flex items-baseline justify-between gap-4 mb-2.5">
              <span className="text-sm font-bold text-white">{activeSingleMeta.shortLabel}</span>
              <span className="text-3xl font-bold font-mono tabular-nums text-cyan-400">
                {singlePct}%
              </span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-3">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${activeSingleMeta.colorClass} transition-all duration-300`}
                style={{ width: `${singlePct}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono tabular-nums">
              <span>
                Decimal <strong className="text-white">{activeProb.toFixed(3)}</strong>
              </span>
              <span>
                Complement P(E&apos;) <strong className="text-slate-200">{compPct}%</strong>
              </span>
              <span>
                30-Yr Analog <strong className="text-cyan-300">{analogYears} / 30 yrs</strong>
              </span>
            </div>
          </div>

          {/* All 5 Climate Events Spectrum (Clickable rows to inspect) */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-400 block mb-2">
              Provincial Climate Event Spectrum (click row to inspect)
            </span>
            <div className="divide-y divide-slate-800/70">
              {SINGLE_EVENT_OPTIONS.map((item) => {
                const pVal = singleProbMap[item.key] ?? 0;
                const pct = (pVal * 100).toFixed(1);
                const isSelected = item.key === singleEvent;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onChangeSingleEvent(item.key)}
                    className={`w-full text-left py-2.5 px-2 rounded transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-800/60' : 'hover:bg-slate-800/30'
                    }`}
                  >
                    <div className="flex justify-between text-xs mb-1.5">
                      <span
                        className={
                          isSelected ? 'text-cyan-300 font-semibold' : 'text-slate-300'
                        }
                      >
                        {item.shortLabel}
                      </span>
                      <span className="font-mono tabular-nums font-bold text-white">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.colorClass} transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-5 pt-4 border-t border-slate-800/80">
          Derived from PAGASA 1991–2020 seasonal tercile distributions adjusted for ENSO state.
        </p>
      </div>

      {/* 03. Combined Event Calculator P(A ∩ B) */}
      <div className="lg:col-span-6 bg-[#0f172a] border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <span className="font-mono text-amber-400 font-semibold">03.</span>
                <span>Joint Climate Probability</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-amber-300">P(A ∩ B) = P(A) × P(B|A)</span>
              </div>
              <h2 className="text-lg font-bold text-white">Combined Event Calculator</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Evaluate compound risk of two climate events occurring concurrently
              </p>
            </div>
            <span className="font-mono text-xs text-amber-300 font-semibold shrink-0 pt-1">
              P(A ∩ B)
            </span>
          </div>

          {/* Event A & B Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label
                htmlFor="combEventASelect"
                className="block text-xs font-semibold text-slate-300 mb-2"
              >
                Climate Event A
              </label>
              <div className="relative">
                <select
                  id="combEventASelect"
                  value={combEventA}
                  onChange={(e) => onChangeCombEventA(e.target.value as ClimateEventKey)}
                  className="w-full pl-3 pr-8 py-2.5 bg-[#070d19] border border-slate-700 focus:border-amber-500 rounded-lg text-xs sm:text-sm text-white outline-none appearance-none cursor-pointer"
                >
                  <option value="below_normal_rain">Below-Normal Rainfall</option>
                  <option value="above_normal_temp">Above-Normal Temperature</option>
                  <option value="drought_dry_spell">Drought / Dry Spell</option>
                  <option value="rainy_wet_day">Rainy / Wet Day</option>
                  <option value="high_humidity">High Humidity (&gt;80%)</option>
                </select>
                <span className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 pointer-events-none">
                  <ChevronDown className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="combEventBSelect"
                className="block text-xs font-semibold text-slate-300 mb-2"
              >
                Climate Event B
              </label>
              <div className="relative">
                <select
                  id="combEventBSelect"
                  value={combEventB}
                  onChange={(e) => onChangeCombEventB(e.target.value as ClimateEventKey)}
                  className="w-full pl-3 pr-8 py-2.5 bg-[#070d19] border border-slate-700 focus:border-amber-500 rounded-lg text-xs sm:text-sm text-white outline-none appearance-none cursor-pointer"
                >
                  <option value="above_normal_temp">Above-Normal Temperature</option>
                  <option value="below_normal_rain">Below-Normal Rainfall</option>
                  <option value="drought_dry_spell">Drought / Dry Spell</option>
                  <option value="high_humidity">High Humidity (&gt;80%)</option>
                  <option value="rainy_wet_day">Rainy / Wet Day</option>
                </select>
                <span className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 pointer-events-none">
                  <ChevronDown className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Joint Output Readout */}
          <div className="py-4 border-y border-slate-800/80 mb-5">
            <div className="flex items-start justify-between gap-4 mb-2.5">
              <div>
                <span className="text-xs font-medium text-amber-300 block">
                  Correlated Joint Probability
                </span>
                <span className="text-sm font-bold text-white">
                  {COMBINED_LABELS[combEventA]} ∩ {COMBINED_LABELS[combEventB]}
                </span>
              </div>
              <span className="text-3xl font-bold font-mono tabular-nums text-amber-400 shrink-0">
                {jointPct}%
              </span>
            </div>

            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-4">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-rose-400 transition-all duration-300"
                style={{ width: `${Math.min(100, parseFloat(jointPct))}%` }}
              />
            </div>

            {/* 3-Column Comparison Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-800/60">
              <div>
                <span className="text-xs text-slate-400 block">Prior P(A)</span>
                <span className="text-sm font-bold font-mono tabular-nums text-white">
                  {(combRes.pB * 100).toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Prior P(B)</span>
                <span className="text-sm font-bold font-mono tabular-nums text-white">
                  {(combRes.pA * 100).toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Naive P(A)·P(B)</span>
                <span className="text-sm font-bold font-mono tabular-nums text-slate-300">
                  {indepPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Coupling Analysis & Formula */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-300">
                Meteorological Coupling Analysis
              </span>
              <span className="text-xs font-semibold text-amber-300">{combRes.coupling}</span>
            </div>
            <div className="font-mono text-xs tabular-nums text-slate-200 bg-[#070d19] border border-slate-800 rounded-lg px-3.5 py-2.5 overflow-x-auto">
              P(A ∩ B) = P(A) × P(B|A) = {combRes.pB.toFixed(3)} × {combRes.pAGivenB.toFixed(3)} ={' '}
              {combRes.pJoint.toFixed(3)} ({jointPct}%)
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-5 pt-4 border-t border-slate-800/80">
          In Philippine tropical climatology, reduced cloud cover during below-normal rainfall
          amplifies solar heating, increasing joint occurrence above naive independence.
        </p>
      </div>
    </section>
  );
};
