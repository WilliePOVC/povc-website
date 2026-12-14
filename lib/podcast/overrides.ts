import type { Episode } from './types';

// Escape hatch: fix any episode's metadata without editing YouTube. Keyed by videoId.
// Prefer the Guest:/Topic:/Portfolio: lines in the YouTube description (see README.md).
export const OVERRIDES: Record<string, Partial<Episode>> = {
  // Ep. 01 — Scout (portfolio company)
  yPCRd2nWH_Q: {
    topic: 'Founders',
    guest: { name: 'Ethan Arpi', role: 'Co-founder & CEO, Scout' },
    portfolioSlug: 'scout',
  },
  // Ep. 02 — sunscreen category deep dive, hosted by Madeline Litvack & Josh Neckes
  H7JmPiBCZG0: { topic: 'Thesis' },
  // Ep. 03 — Cofertility (portfolio company)
  xf7NtIhOOBU: {
    topic: 'Founders',
    guest: { name: 'Lauren Makler', role: 'Co-Founder & CEO, Cofertility' },
    portfolioSlug: 'cofertility',
  },
  // Ep. 06 — Influencer marketing with Poster Child CEO James Brownstein
  // Ep. 07 — Resiliency with Jacob Bar CEO Jake Levy (added 2026-12-14)
  cwVKhmNI4RM: { topic: 'Founders', guest: { name: 'Jake Levy', role: 'CEO, Jacob Bar' } },
  KxoGPIOfbv4: { topic: 'Founders', guest: { name: 'James Brownstein', role: 'CEO, Poster Child' } },
  // Ep. 05 — AEO deep dive with Jake Makler
  islpUulylHQ: { topic: 'Founders', guest: { name: 'Jake Makler' } },
  // Ep. 04 — Willie Litvack on building and investing at Press On Ventures (added by Madeline 2026-11-04)
  a7iTuJGYkQA: { topic: 'Thesis', guest: { name: 'William Litvack', role: 'Founder & Managing Partner, Press On Ventures' } },
};
