export interface ColorGradeCase {
  id: string;
  title: string;
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  year?: string;
  client?: string;
  role?: string;
  source?: string;
  pipeline?: string;
  notes?: string;
  aspectClass?: string;
  projectId?: string;
}

export const colorGradeCases: ColorGradeCase[] = [
  {
    id: 'bona',
    title: 'Bona',
    beforeSrc: '/images/grades/bona-before.webp',
    afterSrc: '/images/grades/bona-after.webp',
    beforeLabel: 'Before · Log',
    afterLabel: 'After · Rec.709',
    year: '2026',
    role: 'Colorist',
    pipeline: 'DaVinci Resolve Studio',
  },
  {
    id: 'dacapo',
    title: 'DaCapo',
    beforeSrc: '/images/grades/dacapo-before.webp',
    afterSrc: '/images/grades/dacapo-after.webp',
    beforeLabel: 'Before · Log',
    afterLabel: 'After · Rec.709',
    year: '2026',
    role: 'Colorist',
    pipeline: 'DaVinci Resolve Studio',
  },
  {
    id: 'scpa',
    title: 'SCPA AVP',
    beforeSrc: '/images/grades/scpa-before.webp',
    afterSrc: '/images/grades/scpa-after.webp',
    beforeLabel: 'Before · Log',
    afterLabel: 'After · Rec.709',
    year: '2026',
    client: 'Digitank Studios',
    role: 'Colorist',
    pipeline: 'DaVinci Resolve Studio',
  },
];