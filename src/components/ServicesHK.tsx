import React from 'react';
import { Film, Layers, Zap } from 'lucide-react';
import {
  ServiceAddOn,
  ServicesLayout,
  ServiceTier,
} from './services/ServicesLayout';

const HK_TIERS: ServiceTier[] = [
  {
    index: '01',
    tierSlug: 'social',
    name: 'The Social Suite',
    target: 'Short-form social growth across Reels and TikTok.',
    price: 'HK$3,500',
    icon: Zap,
    deliverables: [
      '4x Vertical Videos (15–30s, 9:16 format)',
      'Hook-driven kinetic editing',
      'Trend-aware audio selection',
      '1 Half-Day Production (Up to 4 Hrs)',
    ],
  },
  {
    index: '02',
    tierSlug: 'brand-story',
    name: 'The Brand Story',
    target: 'Website hero headers and flagship brand films.',
    price: 'HK$7,500',
    icon: Film,
    highlight: true,
    deliverables: [
      '1x Master Cut (60–90s, 16:9)',
      '1x Vertical Teaser (15s, 9:16)',
      'Narrative pacing & custom color grade',
      'Full-Day Production (Up to 8 Hrs)',
    ],
  },
  {
    index: '03',
    tierSlug: 'full-campaign',
    name: 'The Full Campaign',
    target: 'Product launches and coordinated multi-platform rollouts.',
    price: 'HK$12,500',
    icon: Layers,
    deliverables: [
      '1x Master Cut (60–90s, 16:9)',
      '4x Vertical Hook Videos (15–30s, 9:16)',
      'Sound design & cross-platform formatting',
      '1.5 Days Production (Up to 12 Hrs)',
    ],
  },
];

const HK_ADD_ONS: ServiceAddOn[] = [
  {
    name: 'Professional Brand Photography',
    price: 'HK$2,500',
    desc: '15–25 high-resolution retouched stills captured during the video production window.',
  },
  {
    name: 'Raw Footage Archive Transfer',
    price: '+50% of Base',
    desc: 'Full delivery of unedited 4K source files with archive usage rights.',
  },
  {
    name: '72-Hour Expedited Delivery',
    price: '+30% of Base',
    desc: 'Priority post-production queue instead of the standard 14-business-day turnaround.',
  },
  {
    name: 'Additional Social Cut-downs',
    price: 'HK$800',
    desc: 'Extra vertical edits cut from the captured project footage.',
  },
];

export const ServicesHK: React.FC = () => {
  return (
    <ServicesLayout
      editionLabel="Edition · Hong Kong (HKD)"
      inquiryHref="/start?region=hk"
      regionHint="Hong Kong SAR & Remote"
      metaTitle="Services & Rates (Hong Kong) — Stayelli"
      metaDescription="Video production, editing, and color grading engagement scopes for brands and agencies in Hong Kong and remote by Stayelli."
      canonicalUrl="https://stayelli.com/services"
      tiers={HK_TIERS}
      addOns={HK_ADD_ONS}
    />
  );
};