import React from 'react';
import { Film, Layers, Zap } from 'lucide-react';
import {
  ServiceAddOn,
  ServicesLayout,
  ServiceTier,
} from './services/ServicesLayout';

const PH_TIERS: ServiceTier[] = [
  {
    index: '01',
    tierSlug: 'social',
    name: 'The Social Suite',
    target: 'Short-form social growth across Reels and TikTok.',
    price: '₱10,000',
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
    price: '₱15,000',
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
    price: '₱22,000',
    icon: Layers,
    deliverables: [
      '1x Master Cut (60–90s, 16:9)',
      '4x Vertical Hook Videos (15–30s, 9:16)',
      'Sound design & cross-platform formatting',
      '1.5 Days Production (Up to 12 Hrs)',
    ],
  },
];

const PH_ADD_ONS: ServiceAddOn[] = [
  {
    name: 'Professional Brand Photography',
    price: '₱5,000',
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
    price: '₱2,000',
    desc: 'Extra vertical edits cut from the captured project footage.',
  },
];

export const Services: React.FC = () => {
  return (
    <ServicesLayout
      editionLabel="Edition · Philippines (PHP)"
      inquiryHref="/start?region=ph"
      regionHint="Manila & Calabarzon"
      metaTitle="Services & Rates (Philippines) — Stayelli"
      metaDescription="Video production, editing, and color grading engagement scopes for brands in Manila and Calabarzon by Stayelli."
      canonicalUrl="https://stayelli.com/services-ph"
      tiers={PH_TIERS}
      addOns={PH_ADD_ONS}
    />
  );
};