export interface SourceRef {
  id: string;
  num: number;
  name: string;
  url: string;
  note: string;
  verified: string; // e.g. "2026-01" or "Verified Jan 2026"
}

/** All URLs validated Jan 2026. Use num for inline citations [1], [2], etc. */
export const SOURCES: SourceRef[] = [
  {
    id: 'comptroller',
    num: 1,
    name: 'NYC Comptroller, Reports',
    url: 'https://comptroller.nyc.gov/reports/',
    note: 'Employment and average wage by sector (Table 7 in economy reports).',
    verified: 'Jan 2026',
  },
  {
    id: 'jolts',
    num: 2,
    name: 'BLS JOLTS, Table 18',
    url: 'https://www.bls.gov/news.release/jolts.t18.htm',
    note: 'Annual average hires rates by industry, not seasonally adjusted (2024).',
    verified: 'Jan 2026',
  },
  {
    id: 'ashby',
    num: 3,
    name: 'Ashby, Talent Trends Report',
    url: 'https://www.ashbyhq.com/talent-trends-report',
    note: 'Interview hours per hire, applications interviewed per hire (white-collar/technical).',
    verified: 'Jan 2026',
  },
  {
    id: 'indeed',
    num: 4,
    name: 'Indeed for Employers',
    url: 'https://www.indeed.com/hire/c/info/how-long-should-interviews-last',
    note: 'Interview duration: 30–60 min per round, 3–5 rounds common.',
    verified: 'Jan 2026',
  },
  {
    id: 'codility',
    num: 5,
    name: 'Codility Support',
    url: 'https://support.codility.com/hc/en-us/articles/360061975652',
    note: 'Assessments typically 0.5–2 hours.',
    verified: 'Jan 2026',
  },
  {
    id: 'interviewing_io',
    num: 6,
    name: 'Interviewing.io (Aline Lerner)',
    url: 'https://interviewing.io/blog/why-engineers-dont-like-take-homes-and-how-companies-can-fix-them',
    note: '58% think take-homes deserve compensation; only 4% ever received it. Survey of ~700 users.',
    verified: 'Jan 2026',
  },
  {
    id: 'minwage',
    num: 7,
    name: 'New York State, Minimum Wage',
    url: 'https://www.ny.gov/programs/new-york-states-minimum-wage',
    note: 'NYC $17/hr effective Jan 1, 2026.',
    verified: 'Jan 2026',
  },
  {
    id: 'lhh',
    num: 8,
    name: 'LHH, Interview-to-Hire Ratio',
    url: 'https://www.lhh.com/us/en/insights/articles/interview-to-hire-ratio',
    note: 'Rule of three: interview at least 3 candidates per opening.',
    verified: 'Jan 2026',
  },
];

export function getSourceByNum(n: number): SourceRef | undefined {
  return SOURCES.find((s) => s.num === n);
}
