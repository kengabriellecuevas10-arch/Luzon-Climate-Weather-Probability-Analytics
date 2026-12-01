import React, { useState } from 'react';
import { ChevronDown, Table2 } from 'lucide-react';
import {
  BASE_MONTHLY_NORMALS,
  BatangasLocality,
  LuzonProvince,
  computeProvinceMetrics,
} from '../data/climateData';

interface ClimatologicalNormalsProps {
  selectedProvince: LuzonProvince;
  batangasLocality: BatangasLocality | null;
  activeMonthIndex: number;
  onSelectMonth: (monthIdx: number) => void;
}

export const ClimatologicalNormals: React.FC<ClimatologicalNormalsProps> = ({
  selectedProvince,
  batangasLocality,
  activeMonthIndex,
  onSelectMonth,
}) => {
  const [expanded, setExpanded] = useState(false);

  const headingTitle = batangasLocality
    ? `PAGASA 12-Month Climatological Normals — ${batangasLocality.name}, Batangas`
    : `PAGASA 12-Month Climatological Normals — ${selectedProvince.name} Province (${selectedProvince.climateType})`;

  const scrollToTopSelector = () => {
    const el = document.getElementById('province-selector-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="climatological-normals"
      className="bg-[#0f172a] border border-slate-800 rounded-xl overflow-hidden"
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-800/30 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <Table2 className="w-5 h-5 text-sky-400 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-white truncate">{headingTitle}</h3>
            <p className="text-xs text-slate-400 truncate">
              Monthly rainfall (mm), rainy days, mean max/min temperature (°C), humidity &amp;
              prevailing winds
            </p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-sky-300 flex items-center gap-1.5 whitespace-nowrap shrink-0">
          <span>{expanded ? 'Hide Table' : 'Show Table'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>

      {expanded && (
        <div className="border-t border-slate-800 px-5 sm:px-7 py-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs font-semibold">
                <th className="py-2.5 pr-4">Month</th>
                <th className="py-2.5 px-3 text-right">Rainfall (mm)</th>
                <th className="py-2.5 px-3 text-right">Rainy Days</th>
                <th className="py-2.5 px-3 text-right">Mean Max (°C)</th>
                <th className="py-2.5 px-3 text-right">Mean Min (°C)</th>
                <th className="py-2.5 px-3 text-right">Rel. Humidity</th>
                <th className="py-2.5 pl-4">Prevailing Wind</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono tabular-nums text-slate-200">
              {BASE_MONTHLY_NORMALS.map((n, idx) => {
                const m = computeProvinceMetrics(selectedProvince, idx, 'neutral', batangasLocality);
                const minTempAdj = (
                  n.minTemp +
                  selectedProvince.tempOffset * 0.85 +
                  (batangasLocality ? batangasLocality.tempOffset * 0.85 : 0)
                ).toFixed(1);
                const isActiveMonth = idx === activeMonthIndex;

                return (
                  <tr
                    key={n.month}
                    onClick={() => {
                      onSelectMonth(idx);
                      scrollToTopSelector();
                    }}
                    className={`cursor-pointer transition-colors ${
                      isActiveMonth
                        ? 'bg-sky-500/15 hover:bg-sky-500/20'
                        : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-2.5 pr-4 font-sans font-semibold text-white">
                      {n.month}
                      {isActiveMonth && (
                        <span className="ml-2 text-xs text-sky-400 font-medium">· Active</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right text-sky-300 font-semibold">
                      {m.estRainMm.toFixed(1)} mm
                    </td>
                    <td className="py-2.5 px-3 text-right">{m.estRainyDays} days</td>
                    <td className="py-2.5 px-3 text-right text-amber-300">
                      {m.estMaxTemp.toFixed(1)}°C
                    </td>
                    <td className="py-2.5 px-3 text-right text-cyan-300">{minTempAdj}°C</td>
                    <td className="py-2.5 px-3 text-right">{m.estHumidity}%</td>
                    <td className="py-2.5 pl-4 font-sans text-xs text-slate-300">{n.wind}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
