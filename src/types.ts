export type NicheCategory = 'Tech & AI' | 'Personal Finance' | 'Fitness' | 'Cooking';

export type VelocityFilter = 'Last 24h' | 'Last 72h' | 'Past 7d';

export type TargetNiche = 'Personal Finance' | 'SaaS Founder' | 'Real Estate' | 'Fitness Trainer' | 'E-commerce Brand';

export interface VideoTrendItem {
  id: string;
  title: string;
  creatorHandle: string;
  creatorName: string;
  followers: number;
  views: number;
  outlierScore: number; // e.g. 18.5
  postedTimeAgo: string;
  platform: 'YouTube Shorts' | 'Instagram Reels';
  niche: NicheCategory;
  isUnderdog: boolean;
  signalBadge: 'Early Signal (<24h)' | 'Peak Viral' | 'Breakout Velocity';
  hookText: string;
  hookType: string;
  duration: string;
  audioTrack: string;
  retentionRate: number; // e.g. 84
  wpm: number;
  keywords: { tag: string; difficulty: 'Low Difficulty' | 'Medium' | 'High' }[];
  transcript: { time: string; text: string; isHook?: boolean }[];
  audienceGaps: string[];
  remixedScripts: Record<TargetNiche, {
    hook: string;
    hookVisualCue: string;
    bodySteps: { timestamp: string; instruction: string; dialog: string }[];
    cta: string;
    ctaNote: string;
  }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
