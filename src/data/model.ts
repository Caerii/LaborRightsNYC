export type Profile = 'business' | 'technical' | 'frontline' | 'trades' | 'public';

export interface SectorRow {
  sector: string;
  employment2023: number;
  avgAnnualWage2023: number;
  hiresRate2024Pct: number;
  annualHiresEst: number;
  profile: Profile;
  candHoursPerHireLow: number;
  candHoursPerHireHigh: number;
  stolenHoursLow: number;
  stolenHoursHigh: number;
  valueLowMinWage: number;
  valueHighMinWage: number;
  valueLowSectorWage: number;
  valueHighSectorWage: number;
}

export interface Totals {
  annualHires: number;
  stolenHoursLow: number;
  stolenHoursHigh: number;
  valueLowMinWage: number;
  valueHighMinWage: number;
  valueLowSectorWage: number;
  valueHighSectorWage: number;
}

export interface WageTierTotal {
  wage_tier: string;
  annual_hires: number;
  stolen_hours_low: number;
  stolen_hours_high: number;
  value_low_minwage: number;
  value_high_minwage: number;
}

export interface PerCandidateHours {
  low: number;
  high: number;
}

export const NYC_MIN_WAGE_2026 = 17;
export const HOURS_PER_WORK_YEAR = 2080;

export const SECTORS: SectorRow[] = [
  { sector: 'Financial Activities', employment2023: 481131, avgAnnualWage2023: 289830, hiresRate2024Pct: 2.2, annualHiresEst: 127018.584, profile: 'business', candHoursPerHireLow: 11.075, candHoursPerHireHigh: 86.105, stolenHoursLow: 1406730.77, stolenHoursHigh: 10936935.04, valueLowMinWage: 23914423, valueHighMinWage: 185927896, valueLowSectorWage: 196017726, valueHighSectorWage: 1523967157 },
  { sector: 'Information', employment2023: 214168, avgAnnualWage2023: 193535, hiresRate2024Pct: 2.7, annualHiresEst: 69390.432, profile: 'technical', candHoursPerHireLow: 50.985, candHoursPerHireHigh: 207.6, stolenHoursLow: 3537871.37, stolenHoursHigh: 14405454.64, valueLowMinWage: 60143813, valueHighMinWage: 244892729, valueLowSectorWage: 329154142, valueHighSectorWage: 1340365306 },
  { sector: 'Professional & Business Services', employment2023: 749769, avgAnnualWage2023: 144640, hiresRate2024Pct: 4.4, annualHiresEst: 395878.032, profile: 'business', candHoursPerHireLow: 11.075, candHoursPerHireHigh: 86.105, stolenHoursLow: 4384348.9, stolenHoursHigh: 34087078.14, valueLowMinWage: 74533931, valueHighMinWage: 579480328, valueLowSectorWage: 304911809, valueHighSectorWage: 2370362891 },
  { sector: 'Wholesale Trade', employment2023: 122492, avgAnnualWage2023: 120640, hiresRate2024Pct: 2.4, annualHiresEst: 35277.696, profile: 'business', candHoursPerHireLow: 11.075, candHoursPerHireHigh: 86.105, stolenHoursLow: 390700.46, stolenHoursHigh: 3037585.8, valueLowMinWage: 6641908, valueHighMinWage: 51638959, valueLowSectorWage: 22652708, valueHighSectorWage: 176079120 },
  { sector: 'Government', employment2023: 557335, avgAnnualWage2023: 96189, hiresRate2024Pct: 1.6, annualHiresEst: 107008.32, profile: 'public', candHoursPerHireLow: 4.5, candHoursPerHireHigh: 51.2, stolenHoursLow: 481537.44, stolenHoursHigh: 5478825.98, valueLowMinWage: 8186136, valueHighMinWage: 93140042, valueLowSectorWage: 22273765, valueHighSectorWage: 253366670 },
  { sector: 'Construction', employment2023: 140140, avgAnnualWage2023: 93363, hiresRate2024Pct: 4.2, annualHiresEst: 70630.56, profile: 'trades', candHoursPerHireLow: 4.5, candHoursPerHireHigh: 29.4, stolenHoursLow: 317837.52, stolenHoursHigh: 2076538.46, valueLowMinWage: 5403238, valueHighMinWage: 35301154, valueLowSectorWage: 14273833, valueHighSectorWage: 93325770 },
  { sector: 'Transportation & Utilities', employment2023: 145827, avgAnnualWage2023: 82009, hiresRate2024Pct: 4.1, annualHiresEst: 71719.91, profile: 'trades', candHoursPerHireLow: 4.5, candHoursPerHireHigh: 29.4, stolenHoursLow: 322739.59, stolenHoursHigh: 2103506.97, valueLowMinWage: 5486573, valueHighMinWage: 35759618, valueLowSectorWage: 12734710, valueHighSectorWage: 83081004 },
  { sector: 'Manufacturing', employment2023: 56841, avgAnnualWage2023: 73847, hiresRate2024Pct: 2.6, annualHiresEst: 17774.592, profile: 'trades', candHoursPerHireLow: 4.5, candHoursPerHireHigh: 29.4, stolenHoursLow: 79985.66, stolenHoursHigh: 522573.41, valueLowMinWage: 1359756, valueHighMinWage: 8883748, valueLowSectorWage: 2833355, valueHighSectorWage: 18504752 },
  { sector: 'Education & Health', employment2023: 1100239, avgAnnualWage2023: 65853, hiresRate2024Pct: 3.2, annualHiresEst: 422491.78, profile: 'public', candHoursPerHireLow: 4.5, candHoursPerHireHigh: 51.2, stolenHoursLow: 1901212.99, stolenHoursHigh: 21631578.93, valueLowMinWage: 32320621, valueHighMinWage: 367736842, valueLowSectorWage: 60160271, valueHighSectorWage: 684857887 },
  { sector: 'Other Services', employment2023: 164460, avgAnnualWage2023: 64601, hiresRate2024Pct: 3.7, annualHiresEst: 73040.44, profile: 'frontline', candHoursPerHireLow: 2.25, candHoursPerHireHigh: 17.1, stolenHoursLow: 164341, stolenHoursHigh: 1247481.5, valueLowMinWage: 2793797, valueHighMinWage: 21207186, valueLowSectorWage: 5106147, valueHighSectorWage: 38746000 },
  { sector: 'Retail Trade', employment2023: 301565, avgAnnualWage2023: 56208, hiresRate2024Pct: 4.0, annualHiresEst: 144751.2, profile: 'frontline', candHoursPerHireLow: 2.25, candHoursPerHireHigh: 17.1, stolenHoursLow: 325690.2, stolenHoursHigh: 2475245.5, valueLowMinWage: 5536733, valueHighMinWage: 42079174, valueLowSectorWage: 8805000, valueHighSectorWage: 66880000 },
  { sector: 'Leisure & Hospitality', employment2023: 431227, avgAnnualWage2023: 56086, hiresRate2024Pct: 5.7, annualHiresEst: 294238.33, profile: 'frontline', candHoursPerHireLow: 2.25, candHoursPerHireHigh: 17.1, stolenHoursLow: 662036.2, stolenHoursHigh: 5031485.2, valueLowMinWage: 11254615, valueHighMinWage: 85535248, valueLowSectorWage: 17888000, valueHighSectorWage: 135600000 },
];

export const TOTALS: Totals = {
  annualHires: 1829907,
  stolenHoursLow: 13976549,
  stolenHoursHigh: 103052441,
  valueLowMinWage: 237601341,
  valueHighMinWage: 1751891494,
  valueLowSectorWage: 996830460,
  valueHighSectorWage: 6785657906,
};

export const WAGE_TIER_TOTALS: WageTierTotal[] = [
  { wage_tier: 'High-wage', annual_hires: 592287, stolen_hours_low: 9328951, stolen_hours_high: 59429470, value_low_minwage: 158592200, value_high_minwage: 1010301000 },
  { wage_tier: 'Low-wage', annual_hires: 935222, stolen_hours_low: 3054857, stolen_hours_high: 30399270, value_low_minwage: 51932570, value_high_minwage: 516787700 },
  { wage_tier: 'Middle-wage', annual_hires: 302398, stolen_hours_low: 1592741, stolen_hours_high: 13223700, value_low_minwage: 27076660, value_high_minwage: 224802900 },
];

export const PER_CANDIDATE_HOURS: Record<Profile, PerCandidateHours> = {
  frontline: { low: 0.75, high: 2.85 },
  trades: { low: 1.5, high: 4.9 },
  public: { low: 1.5, high: 6.4 },
  business: { low: 1.3, high: 4.14 },
  technical: { low: 3.33, high: 10.08 },
};

export const PROFILE_LABELS: Record<Profile, string> = {
  business: 'Business / white-collar',
  technical: 'Technical / product / engineering',
  frontline: 'Frontline / service',
  trades: 'Trades / middle-wage',
  public: 'Public sector',
};
