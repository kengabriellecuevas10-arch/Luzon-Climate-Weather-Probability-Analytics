export type EnsoPhase = 'neutral' | 'elnino' | 'lanina';

export type ClimateEventKey =
  | 'below_normal_rain'
  | 'above_normal_temp'
  | 'drought_dry_spell'
  | 'rainy_wet_day'
  | 'sunny_clear_day'
  | 'high_humidity'
  | 'elnino_surge'
  | 'habagat_flow'
  | 'amihan_flow';

export type SortMetric = 'drought' | 'belowRain' | 'aboveTemp' | 'heatIndex';

export interface MonthlyNormal {
  month: string;
  rainMm: number;
  rainyDays: number;
  maxTemp: number;
  minTemp: number;
  humidity: number;
  wind: string;
  season: string;
  rainWindow: string;
}

export interface LuzonProvince {
  name: string;
  region: string;
  station: string;
  climateType: string;
  climateDesc: string;
  tempOffset: number;
  rainMult: number;
  droughtSens: number;
  tempSens: number;
  peakHI: number;
  featured: boolean;
}

export interface BatangasLocality {
  name: string;
  type: 'Component City' | 'Municipality';
  elevation: number;
  tempOffset: number;
  humidityOffset: number;
  rainFactor: number;
  rank: number | null;
  tier: 'S' | 'A' | 'B' | null;
  peakHI: string;
  note: string;
}

export interface ProvinceMetrics {
  pBelowNormalRain: number;
  pAboveNormalTemp: number;
  pDrought: number;
  pRainyDay: number;
  pSunnyDay: number;
  pHighHumidity: number;
  estMaxTemp: number;
  estHeatIndex: number;
  estHumidity: number;
  estRainMm: number;
  estRainyDays: number;
  rainWindow: string;
  season: string;
  wind: string;
}

export interface ConditionalResult {
  pA: number;
  pB: number;
  pJoint: number;
  pAGivenB: number;
  coupling: string;
}

/**
 * 1. Base PAGASA Ambulong (Batangas) 12-Month Climatological Curve (1991–2020)
 */
export const BASE_MONTHLY_NORMALS: MonthlyNormal[] = [
  { month: 'January',   rainMm: 22.7,  rainyDays: 4,  maxTemp: 29.8, minTemp: 21.6, humidity: 80, wind: 'NE (Amihan)',     season: 'Dry Northeast Monsoon (Amihan)',       rainWindow: '1:00 PM – 4:00 PM (Isolated Light)' },
  { month: 'February',  rainMm: 16.0,  rainyDays: 3,  maxTemp: 30.8, minTemp: 21.8, humidity: 77, wind: 'NE (Amihan)',     season: 'Peak Dry Season (Amihan)',             rainWindow: '2:00 PM – 4:30 PM (Rare Drizzle)' },
  { month: 'March',     rainMm: 21.5,  rainyDays: 3,  maxTemp: 32.4, minTemp: 22.6, humidity: 74, wind: 'E (Easterlies)',  season: 'Hot & Dry Transition (Easterlies)',    rainWindow: '2:30 PM – 5:00 PM (Heat Shower)' },
  { month: 'April',     rainMm: 35.0,  rainyDays: 4,  maxTemp: 34.2, minTemp: 23.9, humidity: 73, wind: 'E (Easterlies)',  season: 'Peak Summer Heat (Easterlies)',        rainWindow: '3:00 PM – 6:00 PM (Convective)' },
  { month: 'May',       rainMm: 116.6, rainyDays: 10, maxTemp: 33.9, minTemp: 24.4, humidity: 77, wind: 'SE / Variable',   season: 'Pre-Monsoon Thunderstorm Transition',  rainWindow: '2:00 PM – 6:00 PM (Thunderstorms)' },
  { month: 'June',      rainMm: 228.7, rainyDays: 16, maxTemp: 32.3, minTemp: 24.1, humidity: 82, wind: 'SW (Habagat)',    season: 'Wet Season Onset (Habagat)',           rainWindow: '1:00 PM – 6:00 PM & Evening' },
  { month: 'July',      rainMm: 329.6, rainyDays: 20, maxTemp: 31.1, minTemp: 23.6, humidity: 85, wind: 'SW (Habagat)',    season: 'Peak Southwest Monsoon (Habagat)',     rainWindow: 'All-Day Surges / 12:00 PM – 7:00 PM' },
  { month: 'August',    rainMm: 286.9, rainyDays: 19, maxTemp: 30.9, minTemp: 23.7, humidity: 86, wind: 'SW (Habagat)',    season: 'Active Southwest Monsoon (Habagat)',   rainWindow: 'Morning Coastal & Afternoon Rains' },
  { month: 'September', rainMm: 255.0, rainyDays: 18, maxTemp: 31.2, minTemp: 23.6, humidity: 85, wind: 'SW (Habagat)',    season: 'Late Southwest Monsoon (Habagat)',     rainWindow: '1:30 PM – 6:30 PM (Monsoon Rains)' },
  { month: 'October',   rainMm: 218.4, rainyDays: 15, maxTemp: 31.3, minTemp: 23.4, humidity: 84, wind: 'NE / E Shift',    season: 'Monsoon Transition & Typhoon Track',   rainWindow: '1:00 PM – 6:00 PM (Shearline/Easterly)' },
  { month: 'November',  rainMm: 144.7, rainyDays: 12, maxTemp: 30.8, minTemp: 23.0, humidity: 83, wind: 'NE (Amihan)',     season: 'Early Northeast Monsoon (Amihan)',     rainWindow: '1:30 PM – 5:00 PM (Passing Showers)' },
  { month: 'December',  rainMm: 92.0,  rainyDays: 9,  maxTemp: 29.9, minTemp: 22.2, humidity: 81, wind: 'NE (Amihan)',     season: 'Cool Northeast Monsoon (Amihan)',      rainWindow: '2:00 PM – 5:00 PM (Brief Showers)' },
];

/**
 * 2. 22 Luzon Provinces Dataset (Modeled on PAGASA Climate Types I, II, III, IV)
 */
export const LUZON_PROVINCES: LuzonProvince[] = [
  { name: 'Batangas',      region: 'Region IV-A (CALABARZON)',  station: 'Ambulong, Batangas (WMO 98432)',   climateType: 'Type I',    climateDesc: 'Two pronounced seasons: dry Nov–Apr, wet May–Oct',  tempOffset: 0.0,  rainMult: 1.00, droughtSens: 1.05, tempSens: 1.05, peakHI: 44.2, featured: true },
  { name: 'Cavite',        region: 'Region IV-A (CALABARZON)',  station: 'Sangley Point, Cavite (WMO 98428)', climateType: 'Type I',    climateDesc: 'Dry Nov–Apr, wet during Habagat May–Oct',          tempOffset: 0.7,  rainMult: 1.02, droughtSens: 1.08, tempSens: 1.10, peakHI: 44.8, featured: true },
  { name: 'Laguna',        region: 'Region IV-A (CALABARZON)',  station: 'UPLB Los Baños Synoptic',          climateType: 'Type I/IV', climateDesc: 'Dry Jan–Apr, wet May–Dec around Laguna de Bay',   tempOffset: -0.2, rainMult: 1.08, droughtSens: 0.96, tempSens: 1.02, peakHI: 42.5, featured: true },
  { name: 'Rizal',         region: 'Region IV-A (CALABARZON)',  station: 'Tanay / Science Garden Ref',      climateType: 'Type I',    climateDesc: 'Dry Nov–Apr, enhanced orographic wet season',       tempOffset: -0.5, rainMult: 1.15, droughtSens: 0.92, tempSens: 0.98, peakHI: 41.6, featured: false },
  { name: 'Quezon',        region: 'Region IV-A (CALABARZON)',  station: 'Tayabas / Infanta Synoptic',      climateType: 'Type II/IV',climateDesc: 'No dry season; pronounced Nov–Jan rainfall',      tempOffset: -0.4, rainMult: 1.38, droughtSens: 0.72, tempSens: 0.90, peakHI: 41.2, featured: true },
  { name: 'Metro Manila',  region: 'NCR (National Capital)',    station: 'Science Garden, QC (WMO 98430)',  climateType: 'Type I',    climateDesc: 'Urban heat island; dry Nov–Apr, wet May–Oct',     tempOffset: 1.1,  rainMult: 1.10, droughtSens: 1.04, tempSens: 1.18, peakHI: 45.4, featured: true },
  { name: 'Bulacan',       region: 'Region III (Central Luzon)',station: 'Malolos / Ipo Agromet',          climateType: 'Type I',    climateDesc: 'Dry Nov–Apr, wet May–Oct in Central Plain',       tempOffset: 0.9,  rainMult: 1.06, droughtSens: 1.12, tempSens: 1.14, peakHI: 45.1, featured: false },
  { name: 'Pampanga',      region: 'Region III (Central Luzon)',station: 'Clark Synoptic (WMO 98327)',      climateType: 'Type I',    climateDesc: 'Warm inland alluvial basin; dry Nov–Apr',         tempOffset: 1.2,  rainMult: 1.04, droughtSens: 1.18, tempSens: 1.16, peakHI: 46.0, featured: true },
  { name: 'Nueva Ecija',   region: 'Region III (Central Luzon)',station: 'Cabanatuan Synoptic (WMO 98330)', climateType: 'Type I',    climateDesc: 'Inland thermal basin; high dry-spell exposure',   tempOffset: 1.4,  rainMult: 0.96, droughtSens: 1.25, tempSens: 1.20, peakHI: 46.5, featured: false },
  { name: 'Tarlac',        region: 'Region III (Central Luzon)',station: 'Hacienda Luisita Agromet',        climateType: 'Type I',    climateDesc: 'Dry Nov–Apr, wet May–Oct; high heat index',       tempOffset: 1.3,  rainMult: 0.98, droughtSens: 1.22, tempSens: 1.18, peakHI: 46.2, featured: false },
  { name: 'Zambales',      region: 'Region III (Central Luzon)',station: 'Iba Synoptic (WMO 98324)',        climateType: 'Type I',    climateDesc: 'Very high Habagat rainfall Jun–Sep, dry winter',  tempOffset: 0.8,  rainMult: 1.42, droughtSens: 1.06, tempSens: 1.08, peakHI: 44.6, featured: false },
  { name: 'Bataan',        region: 'Region III (Central Luzon)',station: 'Balanga / Cubi Point Ref',        climateType: 'Type I',    climateDesc: 'Peninsular Type I climate; strong Habagat rain',  tempOffset: 0.7,  rainMult: 1.28, droughtSens: 1.04, tempSens: 1.06, peakHI: 44.1, featured: false },
  { name: 'Pangasinan',    region: 'Region I (Ilocos Region)',  station: 'Dagupan Synoptic (WMO 98325)',    climateType: 'Type I',    climateDesc: 'Extreme dry-season heat index hub; wet Jun–Sep',  tempOffset: 1.5,  rainMult: 1.14, droughtSens: 1.20, tempSens: 1.22, peakHI: 47.2, featured: true },
  { name: 'La Union',      region: 'Region I (Ilocos Region)',  station: 'San Fernando Agromet',            climateType: 'Type I',    climateDesc: 'Coastal Type I climate; dry Nov–Apr',             tempOffset: 0.8,  rainMult: 1.12, droughtSens: 1.14, tempSens: 1.10, peakHI: 44.5, featured: false },
  { name: 'Ilocos Norte',  region: 'Region I (Ilocos Region)',  station: 'Laoag Synoptic (WMO 98223)',      climateType: 'Type I',    climateDesc: 'Pronounced dry season Nov–Apr; typhoon corridor', tempOffset: 0.9,  rainMult: 1.05, droughtSens: 1.24, tempSens: 1.12, peakHI: 44.9, featured: false },
  { name: 'Ilocos Sur',    region: 'Region I (Ilocos Region)',  station: 'Vigan / Sinait Synoptic',         climateType: 'Type I',    climateDesc: 'Dry Nov–Apr, wet May–Oct along western coast',    tempOffset: 0.8,  rainMult: 1.08, droughtSens: 1.20, tempSens: 1.10, peakHI: 44.4, featured: false },
  { name: 'Benguet',       region: 'CAR (Cordillera)',          station: 'Baguio Synoptic (WMO 98328)',     climateType: 'Type I',    climateDesc: 'High-altitude cool climate (~1,500m ASL)',        tempOffset: -7.5, rainMult: 1.48, droughtSens: 0.78, tempSens: 0.72, peakHI: 28.4, featured: true },
  { name: 'Cagayan',       region: 'Region II (Cagayan Valley)',station: 'Tuguegarao Synoptic (WMO 98233)', climateType: 'Type III',  climateDesc: 'Short dry season; extreme summer max temps',     tempOffset: 1.8,  rainMult: 0.94, droughtSens: 1.26, tempSens: 1.25, peakHI: 47.8, featured: true },
  { name: 'Isabela',       region: 'Region II (Cagayan Valley)',station: 'Echague / Ilagan Agromet',        climateType: 'Type III',  climateDesc: 'Warm valley interior; dry Jan–Apr',               tempOffset: 1.5,  rainMult: 0.95, droughtSens: 1.22, tempSens: 1.20, peakHI: 46.8, featured: false },
  { name: 'Albay',         region: 'Region V (Bicol Region)',   station: 'Legazpi Synoptic (WMO 98444)',    climateType: 'Type II',   climateDesc: 'No dry season; max rainfall Nov–Jan (Amihan)',    tempOffset: 0.2,  rainMult: 1.44, droughtSens: 0.68, tempSens: 0.94, peakHI: 43.0, featured: false },
  { name: 'Camarines Sur', region: 'Region V (Bicol Region)',   station: 'Pili / Naga Agromet',             climateType: 'Type II/IV',climateDesc: 'Evenly distributed rain with Nov–Jan peak',       tempOffset: 0.4,  rainMult: 1.32, droughtSens: 0.74, tempSens: 0.96, peakHI: 43.4, featured: false },
  { name: 'Sorsogon',      region: 'Region V (Bicol Region)',   station: 'Juban / Sorsogon Synoptic',       climateType: 'Type II',   climateDesc: 'No dry season; heavy northeast monsoon rains',    tempOffset: 0.1,  rainMult: 1.46, droughtSens: 0.65, tempSens: 0.92, peakHI: 42.6, featured: false },
];

/**
 * 3. Batangas Cities & Municipalities (Top 10 Hottest Ranked #1–#10 + Upland/Lakeside Localities)
 */
export const BATANGAS_CITIES: BatangasLocality[] = [
  { name: 'Batangas City', type: 'Component City', elevation: 12,  tempOffset: 1.6,  humidityOffset: 2, rainFactor: 1.00, rank: 1,    tier: 'S',  peakHI: '44.2°C', note: 'Port & dense urban heat island hub' },
  { name: 'Nasugbu',       type: 'Municipality',   elevation: 10,  tempOffset: 1.5,  humidityOffset: 2, rainFactor: 1.08, rank: 2,    tier: 'S',  peakHI: '43.6°C', note: 'Western coastal plains & bay exposure' },
  { name: 'Balayan',       type: 'Municipality',   elevation: 8,   tempOffset: 1.3,  humidityOffset: 2, rainFactor: 1.04, rank: 3,    tier: 'S',  peakHI: '42.8°C', note: 'Low-lying coastal bay heat retention' },
  { name: 'Lemery',        type: 'Municipality',   elevation: 9,   tempOffset: 1.1,  humidityOffset: 1, rainFactor: 1.02, rank: 4,    tier: 'A',  peakHI: '41.4°C', note: 'Balayan Bay coastal alluvial lowland' },
  { name: 'Calaca',        type: 'Component City', elevation: 15,  tempOffset: 1.0,  humidityOffset: 1, rainFactor: 1.01, rank: 5,    tier: 'A',  peakHI: '40.8°C', note: 'Coastal industrial lowland corridor' },
  { name: 'Tanauan City',  type: 'Component City', elevation: 48,  tempOffset: 0.6,  humidityOffset: 0, rainFactor: 1.00, rank: 6,    tier: 'A',  peakHI: '39.9°C', note: 'Lakeside basin (PAGASA Ambulong base)' },
  { name: 'Bauan',         type: 'Municipality',   elevation: 14,  tempOffset: 0.8,  humidityOffset: 1, rainFactor: 0.99, rank: 7,    tier: 'A',  peakHI: '39.4°C', note: 'Batangas Bay coastal industrial strip' },
  { name: 'San Juan',      type: 'Municipality',   elevation: 18,  tempOffset: 0.5,  humidityOffset: 1, rainFactor: 1.03, rank: 8,    tier: 'B',  peakHI: '38.2°C', note: 'Eastern Tayabas Bay coastal plains' },
  { name: 'Santo Tomas',   type: 'Component City', elevation: 135, tempOffset: 0.2,  humidityOffset: 0, rainFactor: 1.04, rank: 9,    tier: 'B',  peakHI: '37.6°C', note: 'Northern industrial plains corridor' },
  { name: 'Taal',          type: 'Municipality',   elevation: 16,  tempOffset: 0.4,  humidityOffset: 1, rainFactor: 1.00, rank: 10,   tier: 'B',  peakHI: '37.1°C', note: 'Pansipit River valley & bay lowland' },
  { name: 'Lipa City',     type: 'Component City', elevation: 312, tempOffset: -1.6, humidityOffset: 2, rainFactor: 1.12, rank: null, tier: null, peakHI: '34.5°C', note: 'Cooler upland plateau (~312m ASL)' },
  { name: 'Mataasnakahoy', type: 'Municipality',   elevation: 378, tempOffset: -2.0, humidityOffset: 3, rainFactor: 1.14, rank: null, tier: null, peakHI: '33.6°C', note: 'Elevated cool lakeside ridge' },
  { name: 'Cuenca',        type: 'Municipality',   elevation: 360, tempOffset: -1.8, humidityOffset: 2, rainFactor: 1.13, rank: null, tier: null, peakHI: '33.9°C', note: 'Mt. Maculot upland slope' },
  { name: 'Malvar',        type: 'Municipality',   elevation: 215, tempOffset: -0.9, humidityOffset: 1, rainFactor: 1.07, rank: null, tier: null, peakHI: '35.6°C', note: 'Moderate inland elevation' },
  { name: 'San Jose',      type: 'Municipality',   elevation: 190, tempOffset: -0.7, humidityOffset: 1, rainFactor: 1.06, rank: null, tier: null, peakHI: '36.0°C', note: 'Central agricultural upland' },
  { name: 'Rosario',       type: 'Municipality',   elevation: 115, tempOffset: -0.2, humidityOffset: 0, rainFactor: 1.05, rank: null, tier: null, peakHI: '36.7°C', note: 'Rolling eastern agricultural plains' },
  { name: 'Ibaan',         type: 'Municipality',   elevation: 130, tempOffset: -0.3, humidityOffset: 0, rainFactor: 1.04, rank: null, tier: null, peakHI: '36.5°C', note: 'Central Batangas rolling plains' },
  { name: 'Mabini',        type: 'Municipality',   elevation: 24,  tempOffset: 0.3,  humidityOffset: 2, rainFactor: 0.98, rank: null, tier: null, peakHI: '36.9°C', note: 'Calumpang Peninsula coastal breeze' },
  { name: 'Talisay',       type: 'Municipality',   elevation: 22,  tempOffset: 0.3,  humidityOffset: 2, rainFactor: 1.06, rank: null, tier: null, peakHI: '36.8°C', note: 'Taal Lake northern shore' },
];

/**
 * Rothfusz Heat Index Formula (°C)
 */
export function computeHeatIndexC(tempC: number, rh: number): number {
  if (tempC < 26.5) return tempC;
  const T = (tempC * 9) / 5 + 32;
  const R = rh;
  const HI =
    -42.379 +
    2.04901523 * T +
    10.14333127 * R -
    0.22475541 * T * R -
    0.00683783 * T * T -
    0.05481717 * R * R +
    0.00122874 * T * T * R +
    0.00085282 * T * R * R -
    0.00000199 * T * T * R * R;
  const hiC = ((HI - 32) * 5) / 9;
  return Math.max(tempC, hiC);
}

export function getPagasaHeatBadge(hiC: number): { label: string; classes: string } {
  if (hiC >= 42) {
    return {
      label: 'Danger (42–51°C)',
      classes: 'text-rose-400',
    };
  }
  if (hiC >= 33) {
    return {
      label: 'Extreme Caution (33–41°C)',
      classes: 'text-amber-400',
    };
  }
  if (hiC >= 27) {
    return {
      label: 'Caution (27–32°C)',
      classes: 'text-yellow-300',
    };
  }
  return {
    label: 'Normal (<27°C)',
    classes: 'text-emerald-400',
  };
}

export function computeProvinceMetrics(
  prov: LuzonProvince,
  monthIdx: number,
  ensoState: EnsoPhase,
  batangasCityObj: BatangasLocality | null = null
): ProvinceMetrics {
  const base = BASE_MONTHLY_NORMALS[monthIdx] || BASE_MONTHLY_NORMALS[11];

  let effectiveRainMult = prov.rainMult;
  if (prov.climateType.includes('Type II')) {
    if (monthIdx >= 10 || monthIdx === 0) effectiveRainMult *= 1.45;
    else if (monthIdx >= 2 && monthIdx <= 4) effectiveRainMult *= 0.85;
  }

  const cityTempOffset = batangasCityObj ? batangasCityObj.tempOffset : 0;
  const cityRainFactor = batangasCityObj ? batangasCityObj.rainFactor : 1.0;
  const cityHumOffset = batangasCityObj ? batangasCityObj.humidityOffset : 0;

  const ensoRainMod = ensoState === 'elnino' ? 0.72 : ensoState === 'lanina' ? 1.28 : 1.0;
  const ensoTempDelta = ensoState === 'elnino' ? 0.7 : ensoState === 'lanina' ? -0.4 : 0.0;
  const ensoBelowRainBoost = ensoState === 'elnino' ? 0.24 : ensoState === 'lanina' ? -0.14 : 0.0;
  const ensoAboveTempBoost = ensoState === 'elnino' ? 0.26 : ensoState === 'lanina' ? -0.15 : 0.0;
  const ensoDroughtBoost = ensoState === 'elnino' ? 0.22 : ensoState === 'lanina' ? -0.10 : 0.0;

  const rawRainProb = (base.rainyDays / 30.4) * effectiveRainMult * cityRainFactor * ensoRainMod;
  const pRainyDay = Math.min(0.88, Math.max(0.06, rawRainProb));
  const pSunnyDay = 1 - pRainyDay;

  const pBelowNormalRain = Math.min(0.82, Math.max(0.10, 0.28 * prov.droughtSens + ensoBelowRainBoost));
  const pAboveNormalTemp = Math.min(0.85, Math.max(0.12, 0.31 * prov.tempSens + ensoAboveTempBoost));

  const drySeasonFactor = base.rainMm < 100 ? 1.25 : 0.72;
  const pDrought = Math.min(0.75, Math.max(0.04, 0.14 * prov.droughtSens * drySeasonFactor + ensoDroughtBoost));

  const estHumidity = Math.min(
    96,
    Math.max(
      60,
      Math.round(base.humidity + cityHumOffset + (ensoState === 'lanina' ? 3 : ensoState === 'elnino' ? -3 : 0))
    )
  );
  const pHighHumidity = Math.min(0.90, Math.max(0.18, (estHumidity - 55) / 38));

  const estMaxTemp = base.maxTemp + prov.tempOffset + cityTempOffset + ensoTempDelta;
  const estHeatIndex = computeHeatIndexC(estMaxTemp, estHumidity);
  const estRainMm = base.rainMm * effectiveRainMult * cityRainFactor * ensoRainMod;
  const estRainyDays = Math.max(1, Math.round(base.rainyDays * effectiveRainMult * cityRainFactor * ensoRainMod));

  return {
    pBelowNormalRain,
    pAboveNormalTemp,
    pDrought,
    pRainyDay,
    pSunnyDay,
    pHighHumidity,
    estMaxTemp,
    estHeatIndex,
    estHumidity,
    estRainMm,
    estRainyDays,
    rainWindow: base.rainWindow,
    season: base.season,
    wind: base.wind,
  };
}

export function getConditionalLikelihood(
  targetA: ClimateEventKey,
  givenB: ClimateEventKey,
  metrics: ProvinceMetrics,
  enso: EnsoPhase,
  monthIndex: number
): ConditionalResult {
  const priors: Record<ClimateEventKey, number> = {
    below_normal_rain: metrics.pBelowNormalRain,
    above_normal_temp: metrics.pAboveNormalTemp,
    drought_dry_spell: metrics.pDrought,
    rainy_wet_day: metrics.pRainyDay,
    sunny_clear_day: metrics.pSunnyDay,
    high_humidity: metrics.pHighHumidity,
    elnino_surge: enso === 'elnino' ? 0.75 : 0.25,
    habagat_flow: monthIndex >= 5 && monthIndex <= 8 ? 0.72 : 0.22,
    amihan_flow: monthIndex >= 10 || monthIndex <= 1 ? 0.74 : 0.20,
  };

  const pA = priors[targetA] ?? 0.30;
  const pB = priors[givenB] ?? 0.30;

  if (targetA === givenB) {
    return {
      pA,
      pB,
      pJoint: pA,
      pAGivenB: 1.0,
      coupling: 'Identity Event (P(A|A) = 1.0)',
    };
  }

  const pairKey = `${targetA}__${givenB}`;
  const liftMap: Record<string, number> = {
    drought_dry_spell__below_normal_rain: 2.35,
    below_normal_rain__drought_dry_spell: 2.35,
    drought_dry_spell__elnino_surge: 2.15,
    above_normal_temp__below_normal_rain: 1.55,
    below_normal_rain__above_normal_temp: 1.55,
    above_normal_temp__elnino_surge: 1.65,
    drought_dry_spell__above_normal_temp: 1.60,
    above_normal_temp__drought_dry_spell: 1.60,
    rainy_wet_day__high_humidity: 1.58,
    high_humidity__rainy_wet_day: 1.58,
    rainy_wet_day__habagat_flow: 1.68,
    sunny_clear_day__amihan_flow: 1.28,
    sunny_clear_day__below_normal_rain: 1.32,
    rainy_wet_day__below_normal_rain: 0.45,
    rainy_wet_day__elnino_surge: 0.58,
    sunny_clear_day__habagat_flow: 0.48,
    above_normal_temp__high_humidity: 1.12,
    high_humidity__above_normal_temp: 1.12,
  };

  const lift = liftMap[pairKey] ?? 1.05;
  const rawPosterior = Math.min(0.94, Math.max(0.04, pA * lift));
  const pJoint = Math.min(pA, pB, rawPosterior * pB);
  const pAGivenB = pJoint / pB;

  let coupling = 'Near-Independent Baseline';
  if (lift > 1.2) coupling = 'Positive Synergistic Coupling';
  else if (lift < 0.85) coupling = 'Inverse / Suppressing Coupling';

  return { pA, pB, pJoint, pAGivenB, coupling };
}
