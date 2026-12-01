import { useMemo, useState } from 'react';
import {
  BATANGAS_CITIES,
  ClimateEventKey,
  EnsoPhase,
  LUZON_PROVINCES,
  SortMetric,
  computeProvinceMetrics,
} from './data/climateData';
import { Header } from './components/Header';
import { ProvinceSelectorSection } from './components/ProvinceSelectorSection';
import { ProbabilityCalculators } from './components/ProbabilityCalculators';
import { ConditionalCalculator } from './components/ConditionalCalculator';
import { ComparisonAndTierList } from './components/ComparisonAndTierList';
import { ClimatologicalNormals } from './components/ClimatologicalNormals';

export default function App() {
  const [provinceName, setProvinceName] = useState<string>('Batangas');
  const [batangasCityName, setBatangasCityName] = useState<string>('Batangas City');
  const [monthIndex, setMonthIndex] = useState<number>(11); // December
  const [enso, setEnso] = useState<EnsoPhase>('neutral');

  const [singleEvent, setSingleEvent] = useState<ClimateEventKey>('below_normal_rain');
  const [combEventA, setCombEventA] = useState<ClimateEventKey>('below_normal_rain');
  const [combEventB, setCombEventB] = useState<ClimateEventKey>('above_normal_temp');
  const [condGivenB, setCondGivenB] = useState<ClimateEventKey>('below_normal_rain');
  const [condTargetA, setCondTargetA] = useState<ClimateEventKey>('drought_dry_spell');
  const [compSortMetric, setCompSortMetric] = useState<SortMetric>('drought');

  const selectedProvince = useMemo(
    () => LUZON_PROVINCES.find((p) => p.name === provinceName) || LUZON_PROVINCES[0],
    [provinceName]
  );

  const isBatangas = selectedProvince.name === 'Batangas';

  const batangasLocality = useMemo(
    () =>
      isBatangas
        ? BATANGAS_CITIES.find((c) => c.name === batangasCityName) || BATANGAS_CITIES[0]
        : null,
    [isBatangas, batangasCityName]
  );

  const metrics = useMemo(
    () => computeProvinceMetrics(selectedProvince, monthIndex, enso, batangasLocality),
    [selectedProvince, monthIndex, enso, batangasLocality]
  );

  const displayLocationName = batangasLocality
    ? `${batangasLocality.name}, Batangas`
    : `${selectedProvince.name} Province`;

  const handleReset = () => {
    setProvinceName('Batangas');
    setBatangasCityName('Batangas City');
    setMonthIndex(11);
    setEnso('neutral');
    setSingleEvent('below_normal_rain');
    setCombEventA('below_normal_rain');
    setCombEventB('above_normal_temp');
    setCondGivenB('below_normal_rain');
    setCondTargetA('drought_dry_spell');
    setCompSortMetric('drought');
  };

  const handleSelectBatangasLocality = (cityName: string) => {
    setProvinceName('Batangas');
    setBatangasCityName(cityName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070d19] text-slate-100">
      <Header stationRef={selectedProvince.station} onReset={handleReset} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-7">
        <ProvinceSelectorSection
          selectedProvince={selectedProvince}
          selectedBatangasCity={batangasCityName}
          monthIndex={monthIndex}
          enso={enso}
          metrics={metrics}
          onSelectProvince={setProvinceName}
          onSelectBatangasCity={setBatangasCityName}
          onSelectMonth={setMonthIndex}
          onSelectEnso={setEnso}
        />

        <ProbabilityCalculators
          displayLocationName={displayLocationName}
          metrics={metrics}
          enso={enso}
          monthIndex={monthIndex}
          singleEvent={singleEvent}
          combEventA={combEventA}
          combEventB={combEventB}
          onChangeSingleEvent={setSingleEvent}
          onChangeCombEventA={setCombEventA}
          onChangeCombEventB={setCombEventB}
        />

        <ConditionalCalculator
          metrics={metrics}
          enso={enso}
          monthIndex={monthIndex}
          condGivenB={condGivenB}
          condTargetA={condTargetA}
          onChangeGivenB={setCondGivenB}
          onChangeTargetA={setCondTargetA}
        />

        <ComparisonAndTierList
          selectedProvinceName={selectedProvince.name}
          selectedBatangasCity={batangasCityName}
          monthIndex={monthIndex}
          enso={enso}
          sortMetric={compSortMetric}
          onChangeSortMetric={setCompSortMetric}
          onSelectProvince={setProvinceName}
          onSelectBatangasLocality={handleSelectBatangasLocality}
        />

        <ClimatologicalNormals
          selectedProvince={selectedProvince}
          batangasLocality={batangasLocality}
          activeMonthIndex={monthIndex}
          onSelectMonth={setMonthIndex}
        />
      </main>

      <footer className="border-t border-slate-800/80 bg-[#050912] mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            Data Attribution: <strong className="text-slate-200">PAGASA-DOST</strong> (Climatology
            and Agrometeorology Division — 1991–2020 Climatological Normals, Seasonal Climate
            Outlook &amp; ENSO Advisory Models).
          </p>
          <span className="font-mono text-slate-500 whitespace-nowrap">
            P(E) · P(A∩B) · P(A|B) = P(A∩B)/P(B)
          </span>
        </div>
      </footer>
    </div>
  );
}
