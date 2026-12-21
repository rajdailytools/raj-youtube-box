/* ============================================================================
 * Pure browser-side math & formatter utilities for the 15 additional tools.
 * Zero fake live analytics, zero fabricated CTR/volume scores.
 * ============================================================================ */

export function formatDurationReadable(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function calculateViewsProjection(params: {
  dailyViews: number;
  dailyGrowthPercent: number;
  goalViews: number;
}) {
  const { dailyViews, dailyGrowthPercent, goalViews } = params;
  if (!Number.isFinite(dailyViews) || dailyViews <= 0) {
    return { error: 'Daily views must be greater than zero.' };
  }
  if (!Number.isFinite(dailyGrowthPercent) || dailyGrowthPercent < -20 || dailyGrowthPercent > 50) {
    return { error: 'Daily growth rate must be between -20% and 50%.' };
  }
  if (!Number.isFinite(goalViews) || goalViews < 0) {
    return { error: 'Goal views must be zero or positive.' };
  }

  let total30 = 0;
  let total90 = 0;
  let total365 = 0;
  let current = dailyViews;
  let cumulative = 0;
  let daysToGoal: number | null = goalViews === 0 ? 0 : null;

  const rate = dailyGrowthPercent / 100;
  for (let day = 1; day <= 3650; day++) {
    cumulative += current;
    if (day <= 30) total30 = cumulative;
    if (day <= 90) total90 = cumulative;
    if (day <= 365) total365 = cumulative;
    if (daysToGoal === null && cumulative >= goalViews) {
      daysToGoal = day;
    }
    if (day >= 365 && (daysToGoal !== null || goalViews === 0)) break;
    current = Math.max(0, current * (1 + rate));
    if (current < 0.01 && daysToGoal === null) break;
  }

  return {
    result: {
      weekly: dailyViews * 7,
      monthlyLinear: dailyViews * 30,
      yearlyLinear: dailyViews * 365,
      monthlyProjected: Math.round(total30),
      quarterlyProjected: Math.round(total90),
      yearlyProjected: Math.round(total365),
      daysToGoal,
    },
  };
}

export function calculateCtr(params: {
  impressions: number;
  clicks: number;
  targetCtrPercent: number;
  targetClicks: number;
}) {
  const { impressions, clicks, targetCtrPercent, targetClicks } = params;
  if (!Number.isFinite(impressions) || impressions <= 0) {
    return { error: 'Impressions must be greater than zero.' };
  }
  if (!Number.isFinite(clicks) || clicks < 0) {
    return { error: 'Clicks must be zero or positive.' };
  }
  if (clicks > impressions) {
    return { error: 'Clicks cannot exceed total impressions.' };
  }

  const ctrPercent = (clicks / impressions) * 100;
  const requiredImpressions =
    targetCtrPercent > 0 && targetClicks > 0
      ? Math.ceil(targetClicks / (targetCtrPercent / 100))
      : null;

  return {
    result: {
      ctrPercent,
      clicksPerThousand: (clicks / impressions) * 1000,
      nonClickImpressions: impressions - clicks,
      requiredImpressions,
    },
  };
}

export function calculateAudienceRetention(params: {
  videoLengthSeconds: number;
  totalViews: number;
  totalWatchMinutes: number;
}) {
  const { videoLengthSeconds, totalViews, totalWatchMinutes } = params;
  if (!Number.isFinite(videoLengthSeconds) || videoLengthSeconds <= 0) {
    return { error: 'Video length must be greater than zero seconds.' };
  }
  if (!Number.isFinite(totalViews) || totalViews <= 0) {
    return { error: 'Total views must be greater than zero.' };
  }
  if (!Number.isFinite(totalWatchMinutes) || totalWatchMinutes < 0) {
    return { error: 'Total watch minutes must be zero or positive.' };
  }

  const avdSeconds = (totalWatchMinutes * 60) / totalViews;
  const retentionPercent = (avdSeconds / videoLengthSeconds) * 100;
  const clampedRetention = Math.min(100, retentionPercent);

  return {
    result: {
      avdSeconds,
      avdMinutes: avdSeconds / 60,
      retentionPercent,
      clampedRetention,
      totalWatchHours: totalWatchMinutes / 60,
      dropOffPercent: Math.max(0, 100 - clampedRetention),
    },
  };
}

export function calculateViewsToSubscribers(params: {
  views: number;
  newSubscribers: number;
  goalSubscribers: number;
}) {
  const { views, newSubscribers, goalSubscribers } = params;
  if (!Number.isFinite(views) || views <= 0) {
    return { error: 'Views must be greater than zero.' };
  }
  if (!Number.isFinite(newSubscribers) || newSubscribers < 0) {
    return { error: 'New subscribers must be zero or positive.' };
  }

  const conversionPercent = (newSubscribers / views) * 100;
  const viewsPerSubscriber = newSubscribers > 0 ? views / newSubscribers : null;
  const viewsNeededForGoal =
    newSubscribers > 0 && goalSubscribers > 0
      ? Math.ceil((goalSubscribers / newSubscribers) * views)
      : null;

  return {
    result: {
      conversionPercent,
      subsPerThousandViews: (newSubscribers / views) * 1000,
      viewsPerSubscriber,
      viewsNeededForGoal,
    },
  };
}

export function calculateVideoBitrate(params: {
  targetFileSizeMB: number;
  durationSeconds: number;
  audioBitrateKbps: number;
}) {
  const { targetFileSizeMB, durationSeconds, audioBitrateKbps } = params;
  if (!Number.isFinite(targetFileSizeMB) || targetFileSizeMB <= 0) {
    return { error: 'Target file size must be greater than zero MB.' };
  }
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return { error: 'Duration must be greater than zero seconds.' };
  }
  if (!Number.isFinite(audioBitrateKbps) || audioBitrateKbps < 0) {
    return { error: 'Audio bitrate must be zero or positive.' };
  }

  const totalKilobits = targetFileSizeMB * 8 * 1000;
  const totalBitrateKbps = totalKilobits / durationSeconds;
  const videoBitrateKbps = Math.max(0, totalBitrateKbps - audioBitrateKbps);
  const videoBitrateMbps = videoBitrateKbps / 1000;

  let resolutionHint = 'Suitable for 360p–480p web video';
  if (videoBitrateMbps >= 35) resolutionHint = 'Suitable for 4K (2160p) 30–60 fps upload';
  else if (videoBitrateMbps >= 16) resolutionHint = 'Suitable for 1440p (2K) 30–60 fps upload';
  else if (videoBitrateMbps >= 8) resolutionHint = 'Suitable for 1080p Full HD 30–60 fps upload';
  else if (videoBitrateMbps >= 5) resolutionHint = 'Suitable for 720p HD 30–60 fps upload';

  return {
    result: {
      totalBitrateKbps,
      videoBitrateKbps,
      videoBitrateMbps,
      resolutionHint,
    },
  };
}

export interface SrtCue {
  index: number;
  timecode: string;
  text: string;
}

export interface SrtValidationResult {
  cues: SrtCue[];
  warnings: string[];
  cleanedSrt: string;
  plainText: string;
  valid: boolean;
}

function srtTimeToMs(tc: string): number | null {
  const m = /^(\d{2}):(\d{2}):(\d{2}),(\d{3})$/.exec(tc.trim());
  if (!m) return null;
  const [, hh, mm, ss, ms] = m;
  const h = Number(hh);
  const min = Number(mm);
  const sec = Number(ss);
  const milli = Number(ms);
  if (min >= 60 || sec >= 60) return null;
  return ((h * 60 + min) * 60 + sec) * 1000 + milli;
}

export function validateAndFormatSrt(raw: string): SrtValidationResult {
  const normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) {
    return { cues: [], warnings: ['Paste SRT subtitle text to validate and format.'], cleanedSrt: '', plainText: '', valid: false };
  }

  const blocks = normalized.split(/\n{2,}/);
  const cues: SrtCue[] = [];
  const warnings: string[] = [];
  let prevEndMs = -1;

  blocks.forEach((block, i) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      warnings.push(`Block ${i + 1}: Incomplete subtitle cue.`);
      return;
    }

    let timeLineIdx = 0;
    if (/^\d+$/.test(lines[0])) {
      timeLineIdx = 1;
    }
    const timecodeRaw = lines[timeLineIdx] || '';
    const arrowParts = timecodeRaw.split('-->').map((p) => p.trim().replace(/\./g, ','));
    if (arrowParts.length !== 2) {
      warnings.push(`Block ${i + 1}: Invalid timecode line "${timecodeRaw}". Expected HH:MM:SS,mmm --> HH:MM:SS,mmm.`);
      return;
    }

    const startMs = srtTimeToMs(arrowParts[0]);
    const endMs = srtTimeToMs(arrowParts[1]);
    if (startMs === null || endMs === null) {
      warnings.push(`Block ${i + 1}: Unrecognized timestamp format "${timecodeRaw}".`);
      return;
    }
    if (endMs <= startMs) {
      warnings.push(`Block ${i + 1}: End time must be after start time.`);
    }
    if (prevEndMs > startMs) {
      warnings.push(`Block ${i + 1}: Overlaps previous cue.`);
    }
    prevEndMs = Math.max(prevEndMs, endMs);

    const text = lines.slice(timeLineIdx + 1).join('\n');
    if (!text) {
      warnings.push(`Block ${i + 1}: Subtitle text is empty.`);
    }

    cues.push({
      index: cues.length + 1,
      timecode: `${arrowParts[0]} --> ${arrowParts[1]}`,
      text,
    });
  });

  const cleanedSrt = cues
    .map((c) => `${c.index}\n${c.timecode}\n${c.text}`)
    .join('\n\n');

  const plainText = cues
    .map((c) => c.text.replace(/\n/g, ' '))
    .join(' ')
    .trim();

  return {
    cues,
    warnings,
    cleanedSrt,
    plainText,
    valid: cues.length > 0 && warnings.length === 0,
  };
}

export function calculateAudioFileSize(params: {
  durationSeconds: number;
  bitrateKbps: number;
  channels: 'mono' | 'stereo';
  sampleRateHz: number;
}) {
  const { durationSeconds, bitrateKbps, channels, sampleRateHz } = params;
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return { error: 'Audio duration must be greater than zero.' };
  }
  if (!Number.isFinite(bitrateKbps) || bitrateKbps <= 0) {
    return { error: 'Bitrate must be greater than zero.' };
  }

  const compressedMB = (durationSeconds * bitrateKbps) / 8 / 1000;
  const chCount = channels === 'stereo' ? 2 : 1;
  const uncompressed16BitMB = (durationSeconds * sampleRateHz * chCount * 2) / 1_000_000;

  return {
    result: {
      compressedMB,
      compressedGB: compressedMB / 1000,
      uncompressed16BitMB,
      uncompressed24BitMB: uncompressed16BitMB * 1.5,
      sizePerMinuteCompressedMB: (60 * bitrateKbps) / 8 / 1000,
    },
  };
}

export function generateChannelNames(niche: string, style: 'modern' | 'creator' | 'studio' | 'short') {
  const clean = niche.trim().replace(/[^\p{L}\p{N}\s]/gu, '');
  if (!clean) return [];
  const cap = clean
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  const spaced = clean
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  const lists: Record<typeof style, string[]> = {
    modern: [`${cap}Lab`, `${spaced} Hub`, `${cap}Flow`, `Daily ${spaced}`, `${cap}Pulse`, `${spaced} Desk`, `NextGen ${spaced}`, `${cap}Grid`],
    creator: [`${spaced} With Me`, `The ${spaced} Guide`, `${spaced} Academy`, `Learn ${spaced}`, `${spaced} Simplified`, `Simply ${spaced}`, `${spaced} Explained`, `${spaced} Unpacked`],
    studio: [`${spaced} Studio`, `${cap} Media`, `${spaced} Works`, `${cap} Productions`, `${spaced} Collective`, `${cap} Foundry`, `${spaced} Room`, `${spaced} Forge`],
    short: [`${cap}TV`, `${cap}HQ`, `${cap}X`, `Go${cap}`, `Pro${cap}`, `My${cap}`, `${cap}Co`, `${cap}Up`],
  };

  return lists[style].map((name) => {
    const handle = `@${name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 30)}`;
    const validHandle = /^@[a-z0-9_.-]{3,30}$/.test(handle);
    return { name, handle, validHandle };
  });
}

export function generateChannelAbout(params: {
  channelName: string;
  niche: string;
  audience: string;
  schedule: string;
  valueLines: string[];
  email: string;
  website: string;
}) {
  const sections: string[] = [];
  if (params.channelName.trim() || params.niche.trim()) {
    sections.push(
      `Welcome to ${params.channelName.trim() || 'our channel'} — your destination for practical ${params.niche.trim() || 'YouTube'} videos built for ${params.audience.trim() || 'creators and learners'}.`
    );
  }
  const items = params.valueLines.map((l) => l.trim()).filter(Boolean);
  if (items.length > 0) {
    sections.push(`What we cover:\n${items.map((l) => `• ${l}`).join('\n')}`);
  }
  if (params.schedule.trim()) {
    sections.push(`Upload Schedule: ${params.schedule.trim()}`);
  }
  if (params.email.trim()) {
    sections.push(`Business & Collaborations: ${params.email.trim()}`);
  }
  if (params.website.trim()) {
    sections.push(`More Resources: ${params.website.trim()}`);
  }
  return sections.join('\n\n');
}

export function generateScriptOutline(params: {
  topic: string;
  targetMinutes: number;
  wpm: number;
  style: 'tutorial' | 'review' | 'story' | 'listicle';
}) {
  const t = params.topic.trim() || 'your topic';
  const totalSec = Math.max(60, Math.round(params.targetMinutes * 60));
  const totalWords = Math.round(params.targetMinutes * params.wpm);

  const beatsByStyle: Record<typeof params.style, Array<{ label: string; pct: number; note: string }>> = {
    tutorial: [
      { label: 'Hook & Final Result Preview', pct: 0.08, note: `Show what viewers will accomplish with ${t} in the first 30 seconds.` },
      { label: 'Requirements & Quick Setup', pct: 0.14, note: `List tools, settings, or prerequisites needed before starting ${t}.` },
      { label: 'Core Step-by-Step Walkthrough', pct: 0.56, note: `Walk cleanly through the main steps with on-screen callouts and timestamps.` },
      { label: 'Common Mistakes & Quick Fixes', pct: 0.14, note: `Answer the 2–3 pitfalls beginners hit most often.` },
      { label: 'Recap & Next Video CTA', pct: 0.08, note: `Summarize the result and point viewers directly to one related video.` },
    ],
    review: [
      { label: 'Hook & Bottom-Line Verdict Preview', pct: 0.09, note: `State who ${t} is for and tease the key pros and cons.` },
      { label: 'Key Specs & Setup Context', pct: 0.16, note: `Explain how you tested ${t} and what matters most.` },
      { label: 'Real-World Strengths & Weaknesses', pct: 0.48, note: `Show honest evidence, side-by-side comparisons, and trade-offs.` },
      { label: 'Who Should Buy / Skip', pct: 0.18, note: `Segment recommendations clearly by budget or use case.` },
      { label: 'Final Takeaway & CTA', pct: 0.09, note: `Wrap up concisely and ask viewers a focused comment question.` },
    ],
    story: [
      { label: 'Cold Open / Stakes Hook', pct: 0.1, note: `Start right in the moment of tension around ${t}.` },
      { label: 'Setup & Context', pct: 0.2, note: `Introduce the starting goal, constraints, and timeline.` },
      { label: 'Turning Points & Obstacles', pct: 0.45, note: `Build momentum through 2–3 key challenges and decisions.` },
      { label: 'Payoff & Lessons Learned', pct: 0.17, note: `Reveal the outcome and honest reflections.` },
      { label: 'Closing Thought & CTA', pct: 0.08, note: `Leave one memorable takeaway and suggest the next watch.` },
    ],
    listicle: [
      { label: 'Hook & List Promise', pct: 0.08, note: `Set expectations clearly: what viewers will learn about ${t}.` },
      { label: 'First Quick Win Items', pct: 0.27, note: `Deliver immediate value early to reward viewer attention.` },
      { label: 'High-Impact Core Items', pct: 0.42, note: `Spend extra depth on the strongest, least obvious insights.` },
      { label: 'Bonus / Pro Tip', pct: 0.14, note: `Include one practical bonus shortcut or template.` },
      { label: 'Summary & Next Step CTA', pct: 0.09, note: `Remind viewers to bookmark/apply and link the companion video.` },
    ],
  };

  let cursor = 0;
  const sections = beatsByStyle[params.style].map((b) => {
    const dur = Math.round(totalSec * b.pct);
    const words = Math.round(totalWords * b.pct);
    const start = cursor;
    cursor += dur;
    return { ...b, startSec: start, endSec: start + dur, durationSec: dur, words };
  });

  return { totalSec, totalWords, sections };
}

export function generateKeywordMatrix(seed: string, audience: string, year: string): string[] {
  const s = seed.trim().toLowerCase();
  if (!s) return [];
  const a = audience.trim().toLowerCase();
  const y = year.trim() || String(new Date().getFullYear());

  const patterns = [
    s,
    `how to ${s}`,
    `${s} tutorial`,
    `${s} guide`,
    `${s} tips`,
    `${s} ${y}`,
    `${s} for beginners`,
    `best ${s} tips`,
    `${s} mistakes to avoid`,
    `${s} step by step`,
    `${s} workflow`,
    `${s} checklist`,
    `${s} setup`,
    `${s} explained`,
    `${s} review`,
    `${s} vs alternatives`,
    `${s} shorts`,
    `free ${s} tools`,
    `${s} ideas`,
    `${s} faq`,
  ];
  if (a) {
    patterns.push(`${s} for ${a}`, `best ${s} for ${a}`, `${a} ${s} guide`);
  }
  return Array.from(new Set(patterns));
}

export function evaluateShortsSpec(width: number, height: number, durationSeconds: number) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return { error: 'Enter valid positive pixel dimensions.' };
  }
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return { error: 'Duration must be greater than zero seconds.' };
  }

  const ratio = width / height;
  const isVertical = height > width;
  const isSquare = Math.abs(ratio - 1) <= 0.02;
  const qualifiesAspect = isVertical || isSquare;
  const qualifiesDuration = durationSeconds <= 180;
  const idealResolution = width >= 1080 && height >= 1920 && Math.abs(ratio - 9 / 16) <= 0.03;

  return {
    result: {
      ratio,
      isVertical,
      isSquare,
      qualifiesAspect,
      qualifiesDuration,
      idealResolution,
      qualifiesAsShort: qualifiesAspect && qualifiesDuration,
      durationLabel:
        durationSeconds <= 60
          ? 'Standard Short (≤60s)'
          : durationSeconds <= 180
          ? 'Extended Short (61s–180s)'
          : 'Too long for Shorts (>180s)',
    },
  };
}
