import React from 'react';
import { ChevronDown, Info } from 'lucide-react';
import {
  ClimateEventKey,
  EnsoPhase,
  ProvinceMetrics,
  getConditionalLikelihood,
} from '../data/climateData';

interface ConditionalCalculatorProps {
  metrics: ProvinceMetrics;
  enso: EnsoPhase;
  monthIndex: number;
  condGivenB: ClimateEventKey;
  condTargetA: ClimateEventKey;
  onChangeGivenB: (val: ClimateEventKey) => void;
  onChangeTargetA: (val: ClimateEventKey) => void;
}

const TARGET_A_LABELS: Record<string, string> = {
  drought_dry_spell: 'Drought / Dry Spell',
  above_normal_temp: 'Above-Normal Temp',
  rainy_wet_day: 'Rainy Day',
  sunny_clear_day: 'Sunny Day',
};

const GIVEN_B_LABELS: Record<string, string> = {
  below_normal_rain: 'Below-Normal Rainfall',
  elnino_surge: 'El Niño Anomaly',
  high_humidity: 'High Humidity (>80%)',
  habagat_flow: 'Habagat Monsoon',
  amihan_flow: 'Amihan Monsoon',
};

export const ConditionalCalculator: React.FC<ConditionalCalculatorProps> = ({
  metrics,
  enso,
  monthIndex,
  condGivenB,
  condTargetA,
  onChangeGivenB,
  onChangeTargetA,
}) => {
  const res = getConditionalLikelihood(condTargetA, condGivenB, metrics, enso, monthIndex);
  const priorPct = (res.pA * 100).toFixed(1);
  const postPct = (res.pAGivenB * 100).toFixed(1);
  const deltaNum = (res.pAGivenB - res.pA) * 100;
  const deltaSign = deltaNum >= 0 ? '+' : '';
  const deltaStr = `${deltaSign}${deltaNum.toFixed(1)}% Risk Shift`;

  return (
    <section
      id="conditional-calculator"
      className="bg-[#0f172a] border border-slate-800 rounded-xl p-5 sm:p-7"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <span className="font-mono text-sky-400 font-semibold">04.</span>
            <span>Bayesian Climate Conditioning</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Conditional Probability Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Determine how an observed climate condition{' '}
            <span className="font-mono text-cyan-300">(Event B)</span> shifts the likelihood of
            target outcome <span className="font-mono text-sky-300">(Event A)</span>.
          </p>
        </div>

        <div className="font-mono text-xs sm:text-sm text-sky-300 bg-[#070d19] border border-slate-800 px-4 py-2 rounded-lg self-start md:self-auto shrink-0">
          P(A | B) = P(A ∩ B) / P(B)
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 Cols: Condition & Target Selectors */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <label
              htmlFor="condGivenBSelect"
              className="block text-xs font-semibold text-cyan-300 mb-2"
            >
              Given Observed Climate Event (B)
            </label>
            <div className="relative">
              <select
                id="condGivenBSelect"
                value={condGivenB}
                onChange={(e) => onChangeGivenB(e.target.value as ClimateEventKey)}
                className="w-full pl-3.5 pr-9 py-2.5 bg-[#070d19] border border-slate-700 focus:border-cyan-500 rounded-lg text-sm text-white outline-none appearance-none cursor-pointer"
              >
                <option value="below_normal_rain">Below-Normal Rainfall Observed</option>
                <option value="elnino_surge">Active El Niño Warm Sea-Surface Anomaly</option>
                <option value="high_humidity">High Relative Humidity (&gt;80%)</option>
                <option value="habagat_flow">Habagat (Southwest Monsoon Surge)</option>
                <option value="amihan_flow">Amihan (Northeast Monsoon Wind)</option>
              </select>
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 pointer-events-none">
                <ChevronDown className="w-4 h-4" />
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="condTargetASelect"
              className="block text-xs font-semibold text-sky-300 mb-2"
            >
              Target Climate Outcome to Predict (A)
            </label>
            <div className="relative">
              <select
                id="condTargetASelect"
                value={condTargetA}
                onChange={(e) => onChangeTargetA(e.target.value as ClimateEventKey)}
                className="w-full pl-3.5 pr-9 py-2.5 bg-[#070d19] border border-slate-700 focus:border-sky-500 rounded-lg text-sm text-white outline-none appearance-none cursor-pointer"
              >
                <option value="drought_dry_spell">Drought / Agricultural Dry Spell</option>
                <option value="above_normal_temp">Above-Normal Temperature</option>
                <option value="rainy_wet_day">Rainy / Measurable Precipitation Day</option>
                <option value="sunny_clear_day">Sunny / Clear Sky Day</option>
              </select>
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 pointer-events-none">
                <ChevronDown className="w-4 h-4" />
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p>
              Compare the baseline prior probability{' '}
              <span className="font-mono text-slate-200">P(A)</span> against the updated posterior
              probability <span className="font-mono text-sky-300">P(A|B)</span> once Event B is
              confirmed.
            </p>
          </div>
        </div>

        {/* Right 7 Cols: Posterior Comparison & Math Breakdown */}
        <div className="lg:col-span-7 lg:border-l lg:border-slate-800 lg:pl-8 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="text-xs text-slate-400 block">Updated Conditional Probability</span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                P({TARGET_A_LABELS[condTargetA]} | {GIVEN_B_LABELS[condGivenB]})
              </h3>
            </div>

            <div className="flex items-baseline gap-3 font-mono tabular-nums">
              <span
                className={`text-xs font-bold ${
                  deltaNum >= 0 ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {deltaStr}
              </span>
              <span className="text-3xl sm:text-4xl font-bold text-sky-400">{postPct}%</span>
            </div>
          </div>

          {/* Prior vs Posterior Bars */}
          <div className="space-y-3.5 py-4 border-y border-slate-800/80">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-400">
                  Baseline Prior Probability <span className="font-mono text-slate-300">P(A)</span>
                </span>
                <span className="font-mono tabular-nums font-bold text-slate-300">
                  {priorPct}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-500 rounded-full transition-all duration-300"
                  style={{ width: `${priorPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-sky-300 font-semibold">
                  Conditional Probability <span className="font-mono">P(A | B)</span>
                </span>
                <span className="font-mono tabular-nums font-bold text-sky-400">{postPct}%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-300"
                  style={{ width: `${postPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* 4-Column Math Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono tabular-nums">
            <div>
              <span className="text-xs text-slate-400 block">Prior P(A)</span>
              <span className="text-sm font-bold text-white">{res.pA.toFixed(3)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Condition P(B)</span>
              <span className="text-sm font-bold text-white">{res.pB.toFixed(3)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Joint P(A∩B)</span>
              <span className="text-sm font-bold text-emerald-400">{res.pJoint.toFixed(3)}</span>
            </div>
            <div>
              <span className="text-xs text-sky-300 block">Posterior P(A|B)</span>
              <span className="text-sm font-bold text-sky-300">{res.pAGivenB.toFixed(3)}</span>
            </div>
          </div>

          <div className="font-mono text-xs tabular-nums text-slate-200 bg-[#070d19] border border-slate-800 rounded-lg px-3.5 py-2.5 overflow-x-auto">
            P(A | B) = P(A ∩ B) / P(B) = {res.pJoint.toFixed(3)} / {res.pB.toFixed(3)} ={' '}
            {res.pAGivenB.toFixed(3)} ({postPct}%)
          </div>
        </div>
      </div>
    </section>
  );
};
