import { gcd } from './calculators';

/* ============================================================================
 * 11. YouTube Title Generator (Local Rule-Based Templates)
 * ============================================================================ */
export type TitleStyle = 'how-to' | 'listicle' | 'comparison' | 'beginner' | 'shorts';

export interface GeneratedTitle {
  title: string;
  length: number;
  status: 'optimal' | 'good' | 'long';
  style: string;
}

export function generateYouTubeTitles(params: {
  topic: string;
  audience: string;
  year: string;
  style: TitleStyle;
}): GeneratedTitle[] {
  const topic = params.topic.trim();
  if (!topic) return [];
  const audience = params.audience.trim() || 'Beginners';
  const year = params.year.trim() || String(new Date().getFullYear());

  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const t = cap(topic);

  const templates: Record<TitleStyle, Array<{ style: string; title: string }>> = {
    'how-to': [
      { style: 'Step-by-Step', title: `How to ${t} (Step-by-Step Guide for ${audience})` },
      { style: 'Direct', title: `How to Master ${t} in ${year}` },
      { style: 'Problem-Solver', title: `${t}: What Most ${audience} Get Wrong` },
      { style: 'Practical', title: `The Simple Way to ${t} Without Stress` },
      { style: 'Checklist', title: `How to Start ${t} Today (Complete Checklist)` },
      { style: 'Walkthrough', title: `${t} Tutorial for ${audience} — Full Walkthrough` },
      { style: 'Fast Start', title: `Learn ${t} Fast: Practical Tips That Work` },
      { style: 'Clear Guide', title: `${t} Explained Simply in Minutes` },
    ],
    listicle: [
      { style: 'Top Tips', title: `7 ${t} Tips Every ${audience} Should Know` },
      { style: 'Mistakes', title: `5 Common ${t} Mistakes to Avoid in ${year}` },
      { style: 'Essentials', title: `10 Practical ${t} Ideas You Can Try Today` },
      { style: 'Quick Wins', title: `6 Smart ${t} Habits That Save Hours` },
      { style: 'Beginner List', title: `5 Things I Wish I Knew Before Starting ${t}` },
      { style: 'Checklist', title: `9 Essential ${t} Tools & Settings (${year})` },
      { style: 'Actionable', title: `3 Easy ${t} Upgrades for Better Results` },
      { style: 'Ranked', title: `Ranking the Best ${t} Strategies for ${audience}` },
    ],
    comparison: [
      { style: 'Honest Review', title: `${t}: Pros, Cons & Who It’s Actually For` },
      { style: 'Worth It', title: `Is ${t} Worth It in ${year}? Honest Breakdown` },
      { style: 'Before/After', title: `I Tested ${t} for 30 Days — Here’s What Happened` },
      { style: 'Side-by-Side', title: `Free vs Paid ${t}: Which Should You Choose?` },
      { style: 'Beginner vs Pro', title: `${t} for ${audience} vs Advanced Workflows` },
      { style: 'Alternative', title: `Better Than Traditional ${t}? Full Comparison` },
    ],
    beginner: [
      { style: 'Start Here', title: `${t} for Complete ${audience} (${year} Guide)` },
      { style: 'First Steps', title: `Starting ${t} From Scratch: First 5 Steps` },
      { style: 'Basics', title: `${t} Basics Explained in Plain English` },
      { style: 'Setup', title: `Best ${t} Setup for ${audience} on a Budget` },
      { style: 'Roadmap', title: `Your First 30 Days With ${t} (Simple Roadmap)` },
      { style: 'FAQ', title: `Every ${audience} Question About ${t} Answered` },
    ],
    shorts: [
      { style: 'Hook', title: `Stop Doing This With ${t}! #Shorts` },
      { style: 'Quick Tip', title: `1 Fast ${t} Tip in 30 Seconds #Shorts` },
      { style: 'Mistake', title: `The #1 ${t} Mistake ${audience} Make #Shorts` },
      { style: 'Hack', title: `Simple ${t} Trick You’ll Wish You Knew #Shorts` },
      { style: 'Comparison', title: `Bad vs Better ${t} (Quick Test) #Shorts` },
      { style: 'Checklist', title: `3-Step ${t} Shortcut #Shorts` },
    ],
  };

  return templates[params.style].map(({ style, title }) => ({
    style,
    title,
    length: title.length,
    status: title.length <= 60 ? 'optimal' : title.length <= 75 ? 'good' : 'long',
  }));
}

/* ============================================================================
 * 12. YouTube Description Generator
 * ============================================================================ */
export function generateYouTubeDescription(params: {
  title: string;
  summary: string;
  keyPoints: string[];
  timestamps: string;
  cta: string;
  links: string;
  hashtags: string;
  includeDisclaimer: boolean;
}): string {
  const sections: string[] = [];

  if (params.title.trim()) {
    sections.push(params.title.trim());
  }
  if (params.summary.trim()) {
    sections.push(params.summary.trim());
  }

  const points = params.keyPoints.map((p) => p.trim()).filter(Boolean);
  if (points.length > 0) {
    sections.push(`What you’ll learn in this video:\n${points.map((p) => `• ${p}`).join('\n')}`);
  }

  if (params.timestamps.trim()) {
    sections.push(`Timestamps:\n${params.timestamps.trim()}`);
  }

  if (params.cta.trim()) {
    sections.push(params.cta.trim());
  }

  if (params.links.trim()) {
    sections.push(`Useful Links:\n${params.links.trim()}`);
  }

  if (params.includeDisclaimer) {
    sections.push(
      'Disclaimer: This video is for educational and informational purposes. Always verify policies, specs, and requirements from official sources.'
    );
  }

  const cleanedTags = params.hashtags
    .split(/[\s,]+/)
    .map((h) => h.trim())
    .filter(Boolean)
    .map((h) => (h.startsWith('#') ? h : `#${h}`))
    .slice(0, 15);
  if (cleanedTags.length > 0) {
    sections.push(cleanedTags.join(' '));
  }

  return sections.join('\n\n');
}

/* ============================================================================
 * 13. YouTube Tag Generator (500-char limit aware)
 * ============================================================================ */
export function generateYouTubeTags(topic: string, extraModifiers: string[] = []): string[] {
  const base = topic
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, ' ');
  if (!base) return [];

  const year = new Date().getFullYear();
  const raw = [
    base,
    `${base} tutorial`,
    `how to ${base}`,
    `${base} guide`,
    `${base} tips`,
    `${base} for beginners`,
    `${base} ${year}`,
    `best ${base} tips`,
    `${base} step by step`,
    `${base} explained`,
    `${base} walkthrough`,
    `${base} mistakes`,
    `${base} workflow`,
    `${base} checklist`,
    `learn ${base}`,
    `${base} ideas`,
    `${base} youtube`,
    ...extraModifiers
      .map((m) => m.trim().toLowerCase())
      .filter(Boolean)
      .flatMap((m) => [m, `${base} ${m}`]),
  ];

  const unique: string[] = [];
  const seen = new Set<string>();
  for (const tag of raw) {
    const clean = tag.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      unique.push(clean);
    }
  }
  return unique;
}

/* ============================================================================
 * 14. YouTube Hashtag Generator
 * ============================================================================ */
export function generateYouTubeHashtags(
  topic: string,
  niche: string,
  format: 'long-form' | 'shorts' | 'live'
): string[] {
  const cleanWord = (str: string) =>
    str
      .trim()
      .replace(/[^\p{L}\p{N}\s]/gu, '')
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('');

  const topicTag = cleanWord(topic);
  const nicheTag = cleanWord(niche);
  if (!topicTag && !nicheTag) return [];

  const list: string[] = [];
  if (topicTag) {
    list.push(
      `#${topicTag}`,
      `#${topicTag}Tips`,
      `#${topicTag}Tutorial`,
      `#${topicTag}Guide`,
      `#Learn${topicTag}`
    );
  }
  if (nicheTag && nicheTag !== topicTag) {
    list.push(`#${nicheTag}`, `#${nicheTag}Creator`, `#${nicheTag}Tips`);
  }
  if (format === 'shorts') {
    list.push('#Shorts', '#YouTubeShorts', '#QuickTips');
  } else if (format === 'live') {
    list.push('#LiveStream', '#YouTubeLive', '#LiveQA');
  } else {
    list.push('#YouTube', '#YouTubeTips', '#ContentCreator');
  }

  return [...new Set(list)];
}

/* ============================================================================
 * 15. YouTube Chapter & Timestamp Generator / Validator
 * ============================================================================ */
export interface ChapterItem {
  id: string;
  time: string;
  label: string;
}

export function parseTimestampToSeconds(raw: string): number | null {
  const clean = raw.trim();
  if (!/^\d{1,2}:\d{2}(:\d{2})?$/.test(clean)) return null;
  const parts = clean.split(':').map(Number);
  if (parts.length === 2) {
    const [m, s] = parts;
    if (s >= 60) return null;
    return m * 60 + s;
  }
  const [h, m, s] = parts;
  if (m >= 60 || s >= 60) return null;
  return h * 3600 + m * 60 + s;
}

export function formatSecondsCompact(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export interface ChapterValidation {
  valid: boolean;
  warnings: string[];
  sortedOutput: string;
  parsedCount: number;
}

export function validateAndFormatChapters(chapters: ChapterItem[]): ChapterValidation {
  const warnings: string[] = [];
  const parsed: Array<{ seconds: number; time: string; label: string }> = [];

  for (let i = 0; i < chapters.length; i++) {
    const c = chapters[i];
    if (!c.label.trim()) {
      warnings.push(`Row ${i + 1}: Add a chapter title.`);
      continue;
    }
    const sec = parseTimestampToSeconds(c.time);
    if (sec === null) {
      warnings.push(`Row ${i + 1}: Invalid time format "${c.time}". Use MM:SS or HH:MM:SS.`);
      continue;
    }
    parsed.push({ seconds: sec, time: formatSecondsCompact(sec), label: c.label.trim() });
  }

  parsed.sort((a, b) => a.seconds - b.seconds);

  if (parsed.length < 3) {
    warnings.push('YouTube requires at least 3 timestamps listed in ascending order.');
  }
  if (parsed.length > 0 && parsed[0].seconds !== 0) {
    warnings.push('The first chapter must start at 00:00.');
  }
  for (let i = 1; i < parsed.length; i++) {
    const diff = parsed[i].seconds - parsed[i - 1].seconds;
    if (diff < 10) {
      warnings.push(
        `Chapter "${parsed[i].label}" is only ${diff}s after "${parsed[i - 1].label}" (YouTube requires at least 10 seconds per chapter).`
      );
    }
  }

  const sortedOutput = parsed.map((p) => `${p.time} ${p.label}`).join('\n');
  return {
    valid: warnings.length === 0,
    warnings,
    sortedOutput,
    parsedCount: parsed.length,
  };
}

/* ============================================================================
 * 17. YouTube Aspect Ratio Calculator
 * ============================================================================ */
export function calculateAspectRatio(width: number, height: number) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return { error: 'Width and height must both be positive numbers.' };
  }
  const divisor = gcd(width, height);
  const ratioW = Math.round(width / divisor);
  const ratioH = Math.round(height / divisor);
  const decimal = width / height;
  const orientation =
    Math.abs(decimal - 1) < 0.01 ? 'Square' : decimal > 1 ? 'Landscape' : 'Portrait / Vertical';

  const matches = [
    { name: '16:9 Standard YouTube / Thumbnail', target: 16 / 9 },
    { name: '9:16 YouTube Shorts / Vertical', target: 9 / 16 },
    { name: '1:1 Square', target: 1 },
    { name: '4:3 Classic', target: 4 / 3 },
    { name: '21:9 Ultrawide Cinema', target: 21 / 9 },
  ];
  const matchedPreset = matches.find((m) => Math.abs(decimal - m.target) <= 0.025)?.name || 'Custom Ratio';

  return {
    result: {
      width,
      height,
      simplified: `${ratioW}:${ratioH}`,
      decimal,
      orientation,
      matchedPreset,
    },
  };
}

/* ============================================================================
 * 18. Video Upload Time Calculator
 * ============================================================================ */
export type FileSizeUnit = 'MB' | 'GB';
export type SpeedUnit = 'Mbps' | 'MBps';

export function calculateUploadTime(params: {
  fileSize: number;
  sizeUnit: FileSizeUnit;
  uploadSpeed: number;
  speedUnit: SpeedUnit;
  overheadPercent: number;
}) {
  const { fileSize, sizeUnit, uploadSpeed, speedUnit, overheadPercent } = params;
  if (!Number.isFinite(fileSize) || fileSize <= 0) {
    return { error: 'File size must be greater than zero.' };
  }
  if (!Number.isFinite(uploadSpeed) || uploadSpeed <= 0) {
    return { error: 'Upload speed must be greater than zero.' };
  }
  if (!Number.isFinite(overheadPercent) || overheadPercent < 0 || overheadPercent > 60) {
    return { error: 'Protocol overhead must be between 0% and 60%.' };
  }

  // Convert file size to decimal megabits (1 MB = 8 Mb, 1 GB = 1000 MB = 8000 Mb)
  const sizeMB = sizeUnit === 'GB' ? fileSize * 1000 : fileSize;
  const sizeMegabits = sizeMB * 8;
  const rawSpeedMbps = speedUnit === 'MBps' ? uploadSpeed * 8 : uploadSpeed;
  const effectiveSpeedMbps = rawSpeedMbps * (1 - overheadPercent / 100);

  if (effectiveSpeedMbps <= 0) {
    return { error: 'Effective upload speed must remain above zero.' };
  }

  const seconds = sizeMegabits / effectiveSpeedMbps;
  const minutes = seconds / 60;
  const hours = seconds / 3600;
  const safe = Math.max(0, Math.round(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;

  return {
    result: {
      sizeMB,
      effectiveSpeedMbps,
      totalSeconds: seconds,
      totalMinutes: minutes,
      totalHours: hours,
      formattedTime: `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`,
    },
  };
}

/* ============================================================================
 * 19. YouTube RPM & CPM Calculator
 * ============================================================================ */
export function calculateRpmCpm(params: {
  totalViews: number;
  monetizedPlaybacks: number;
  grossAdRevenue: number;
  creatorSharePercent: number;
}) {
  const { totalViews, monetizedPlaybacks, grossAdRevenue, creatorSharePercent } = params;
  if (!Number.isFinite(totalViews) || totalViews <= 0) {
    return { error: 'Total views must be greater than zero.' };
  }
  if (!Number.isFinite(monetizedPlaybacks) || monetizedPlaybacks <= 0) {
    return { error: 'Monetized playbacks must be greater than zero.' };
  }
  if (!Number.isFinite(grossAdRevenue) || grossAdRevenue < 0) {
    return { error: 'Gross ad revenue must be zero or positive.' };
  }
  if (
    !Number.isFinite(creatorSharePercent) ||
    creatorSharePercent <= 0 ||
    creatorSharePercent > 100
  ) {
    return { error: 'Creator revenue share must be between 1% and 100%.' };
  }

  const cpm = (grossAdRevenue / monetizedPlaybacks) * 1000;
  const netCreatorRevenue = grossAdRevenue * (creatorSharePercent / 100);
  const rpm = (netCreatorRevenue / totalViews) * 1000;
  const monetizedRate = Math.min(100, (monetizedPlaybacks / totalViews) * 100);

  return {
    result: {
      cpm,
      rpm,
      grossAdRevenue,
      netCreatorRevenue,
      platformShare: grossAdRevenue - netCreatorRevenue,
      monetizedRate,
    },
  };
}

/* ============================================================================
 * 20. YouTube Shorts Duration Planner
 * ============================================================================ */
export function calculateShortsPlan(params: {
  targetSeconds: number;
  wordsPerMinute: number;
  hookSeconds: number;
  ctaSeconds: number;
}) {
  const { targetSeconds, wordsPerMinute, hookSeconds, ctaSeconds } = params;
  if (!Number.isFinite(targetSeconds) || targetSeconds < 5 || targetSeconds > 180) {
    return { error: 'Target Short duration must be between 5 and 180 seconds.' };
  }
  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute < 80 || wordsPerMinute > 260) {
    return { error: 'Speaking pace must be between 80 and 260 words per minute.' };
  }
  if (hookSeconds < 0 || ctaSeconds < 0 || hookSeconds + ctaSeconds >= targetSeconds) {
    return { error: 'Hook + CTA duration must leave time for the main body.' };
  }

  const bodySeconds = targetSeconds - hookSeconds - ctaSeconds;
  const wordsPerSecond = wordsPerMinute / 60;
  const totalWords = Math.round(targetSeconds * wordsPerSecond);
  const hookWords = Math.round(hookSeconds * wordsPerSecond);
  const bodyWords = Math.round(bodySeconds * wordsPerSecond);
  const ctaWords = Math.round(ctaSeconds * wordsPerSecond);

  return {
    result: {
      targetSeconds,
      hookSeconds,
      bodySeconds,
      ctaSeconds,
      totalWords,
      hookWords,
      bodyWords,
      ctaWords,
      beats: [
        { phase: 'Hook (Grab Attention)', start: 0, end: hookSeconds, duration: hookSeconds, words: hookWords },
        { phase: 'Core Value / Story Body', start: hookSeconds, end: hookSeconds + bodySeconds, duration: bodySeconds, words: bodyWords },
        { phase: 'Loop / CTA Ending', start: hookSeconds + bodySeconds, end: targetSeconds, duration: ctaSeconds, words: ctaWords },
      ],
    },
  };
}

/* ============================================================================
 * 21. YouTube A/B Title Comparison (Structural Checklist — NO Fake CTR Scores)
 * ============================================================================ */
export interface TitleComparisonMetrics {
  text: string;
  charCount: number;
  wordCount: number;
  fitsDesktop: boolean;
  fitsMobile: boolean;
  hasNumber: boolean;
  hasQuestion: boolean;
  hasBrackets: boolean;
  truncatedDesktop: string;
  truncatedMobile: string;
}

export function analyzeTitleStructure(text: string): TitleComparisonMetrics {
  const clean = text.trim();
  const charCount = clean.length;
  const wordCount = clean ? clean.split(/\s+/).length : 0;
  return {
    text: clean,
    charCount,
    wordCount,
    fitsDesktop: charCount > 0 && charCount <= 60,
    fitsMobile: charCount > 0 && charCount <= 48,
    hasNumber: /\d/.test(clean),
    hasQuestion: clean.includes('?'),
    hasBrackets: /[\[\]()]/.test(clean),
    truncatedDesktop: charCount > 60 ? `${clean.slice(0, 57)}...` : clean,
    truncatedMobile: charCount > 48 ? `${clean.slice(0, 45)}...` : clean,
  };
}

/* ============================================================================
 * 22. YouTube Video Idea Generator (Local Template-Based)
 * ============================================================================ */
export type IdeaGoal = 'discovery' | 'tutorial' | 'community' | 'review';
export type IdeaFormat = 'long-form' | 'shorts' | 'live';

export function generateVideoIdeas(niche: string, goal: IdeaGoal, format: IdeaFormat): string[] {
  const n = niche.trim();
  if (!n) return [];
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const topic = cap(n);

  const fmtLabel = format === 'shorts' ? '60-Second Short' : format === 'live' ? 'Live Q&A Session' : 'Deep-Dive Video';

  const byGoal: Record<IdeaGoal, string[]> = {
    discovery: [
      `[${fmtLabel}] 5 ${topic} Myths Beginners Still Believe`,
      `[${fmtLabel}] What I Wish I Knew Before Starting ${topic}`,
      `[${fmtLabel}] ${topic} Mistakes That Quietly Hurt Your Results`,
      `[${fmtLabel}] A Realistic Beginner’s First Week With ${topic}`,
      `[${fmtLabel}] Fast ${topic} Breakdown: What Actually Matters`,
      `[${fmtLabel}] Comparing 3 Popular ${topic} Approaches`,
    ],
    tutorial: [
      `[${fmtLabel}] Complete Step-by-Step ${topic} Setup Guide`,
      `[${fmtLabel}] How to Improve Your ${topic} Workflow in 15 Minutes`,
      `[${fmtLabel}] ${topic} Checklist: From Start to Publish`,
      `[${fmtLabel}] Fixing the 3 Most Common ${topic} Problems`,
      `[${fmtLabel}] Beginner to Confident: ${topic} Roadmap`,
      `[${fmtLabel}] Practical ${topic} Walkthrough Using Free Tools`,
    ],
    community: [
      `[${fmtLabel}] Answering Your Top Questions About ${topic}`,
      `[${fmtLabel}] Reviewing Viewer Submissions in ${topic}`,
      `[${fmtLabel}] Unpopular Opinions About ${topic} (Agree or Disagree?)`,
      `[${fmtLabel}] Behind the Scenes of My ${topic} Process`,
      `[${fmtLabel}] Community Poll Results: Best ${topic} Strategy`,
      `[${fmtLabel}] Live Audit / Feedback Session for ${topic}`,
    ],
    review: [
      `[${fmtLabel}] Honest Review: Best Free Tools for ${topic}`,
      `[${fmtLabel}] Budget vs Premium ${topic} Setup Comparison`,
      `[${fmtLabel}] 30 Days Testing a New ${topic} Method`,
      `[${fmtLabel}] Is Popular ${topic} Advice Still Worth Following?`,
      `[${fmtLabel}] Pros & Cons of the Most Recommended ${topic} Gear`,
      `[${fmtLabel}] My Actual ${topic} Toolkit Breakdown`,
    ],
  };

  return byGoal[goal];
}
