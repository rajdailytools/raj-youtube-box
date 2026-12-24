export type GuideCategoryId =
  | 'youtube-seo'
  | 'channel-setup'
  | 'video-optimization'
  | 'thumbnails'
  | 'title-description'
  | 'analytics'
  | 'shorts'
  | 'publishing'
  | 'creator-tutorials'
  | 'channel-growth';

export interface GuideCategory {
  id: GuideCategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  category: GuideCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  readingTime: string;
  updatedDate: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  mistakes: string[];
  relatedToolPaths: Array<{ name: string; path: string; note: string }>;
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'youtube-seo',
    name: 'YouTube SEO Guides',
    shortName: 'YouTube SEO',
    description: 'Keyword planning, search intent matching, and discoverability fundamentals.',
  },
  {
    id: 'channel-setup',
    name: 'YouTube Channel Setup',
    shortName: 'Channel Setup',
    description: 'Channel naming, positioning, branding dimensions, and profile setup.',
  },
  {
    id: 'video-optimization',
    name: 'Video Optimization Guides',
    shortName: 'Video Optimization',
    description: 'Technical export settings, captions, chapters, and viewer retention pacing.',
  },
  {
    id: 'thumbnails',
    name: 'YouTube Thumbnail Guides',
    shortName: 'Thumbnails',
    description: 'Thumbnail dimensions, visual hierarchy, mobile legibility, and safe areas.',
  },
  {
    id: 'title-description',
    name: 'YouTube Title & Description Guides',
    shortName: 'Titles & Descriptions',
    description: 'Clear hook writing, keyword placement, chapter formatting, and A/B testing.',
  },
  {
    id: 'analytics',
    name: 'YouTube Analytics Guides',
    shortName: 'Analytics',
    description: 'Understanding CTR, average view duration, RPM vs CPM, and conversion ratios.',
  },
  {
    id: 'shorts',
    name: 'YouTube Shorts Guides',
    shortName: 'Shorts',
    description: 'Vertical framing, hook timing, pacing, and repurposing workflows for Shorts.',
  },
  {
    id: 'publishing',
    name: 'Video Publishing Guides',
    shortName: 'Publishing',
    description: 'Consistent upload schedules, time-zone planning, and pre-publish checklists.',
  },
  {
    id: 'creator-tutorials',
    name: 'YouTube Creator Tutorials',
    shortName: 'Creator Tutorials',
    description: 'Structured scripting, audio quality targets, and repeatable production workflows.',
  },
  {
    id: 'channel-growth',
    name: 'Channel Growth Educational Guides',
    shortName: 'Channel Growth',
    description: 'Building sustainable playlists, milestone tracking, and monetization readiness.',
  },
];

export const GUIDES: GuideArticle[] = [
  {
    slug: 'youtube-seo-keyword-research-guide',
    category: 'youtube-seo',
    title: 'Complete YouTube SEO Guide: Keywords, Search Intent & Ranking Signals',
    shortTitle: 'Complete YouTube SEO Guide',
    description:
      'Learn how YouTube search works, how to map viewer intent into video topics, and how to align titles, descriptions, tags, and hashtags without keyword stuffing.',
    readingTime: '6 min read',
    updatedDate: '2026-01-15',
    keyTakeaways: [
      'Match one clear viewer problem or question per video instead of cramming unrelated keywords.',
      'Front-load your primary search phrase naturally in the title and the first two lines of the description.',
      'Tags help resolve spelling variations and context; viewer satisfaction and click behavior drive long-term discovery.',
    ],
    sections: [
      {
        heading: 'How YouTube Search Evaluates Your Video',
        paragraphs: [
          'YouTube search combines text relevance with viewer behavior. Before a video earns consistent impressions, YouTube inspects your title, description, spoken captions, and topic cues to understand who should see it first.',
          'Once impressions roll in, click-through rate (CTR) and average view duration signal whether the video genuinely delivered on its promise.',
        ],
        bullets: [
          'Start with search intent: tutorial ("how to"), comparison ("X vs Y"), list, or review.',
          'Check phrasing viewers actually type, not internal jargon.',
          'Deliver the core answer or hook within the first 15 to 30 seconds to hold search viewers.',
        ],
      },
      {
        heading: 'Structuring Keywords Across Your Metadata',
        paragraphs: [
          'Keep your metadata cohesive and natural. A clear title paired with a helpful summary outperforms long lists of repetitive phrases.',
        ],
        bullets: [
          'Title: Place the main keyword early and keep length concise (~50–65 characters).',
          'Description: Summarize the video in 2–3 natural sentences containing the core topic and a related phrase.',
          'Tags & Hashtags: Use 5–12 relevant tags (including common variations) and 2–3 focused hashtags.',
          'Captions: Upload accurate SRT captions so spoken terms reinforce topic relevance.',
        ],
      },
      {
        heading: 'Turning Search Viewers into Returning Subscribers',
        paragraphs: [
          'Search viewers often arrive for a single answer. Connect each tutorial to a logical follow-up video via an end screen and place it inside a themed playlist so sessions continue naturally.',
        ],
      },
    ],
    mistakes: [
      'Copying unrelated trending keywords into descriptions or tags.',
      'Targeting broad single-word topics before building channel authority.',
      'Ignoring caption accuracy for technical names and product terms.',
    ],
    relatedToolPaths: [
      { name: 'YouTube Keyword Planner', path: '/tools/youtube-keyword-planner', note: 'Expand seed topics into structured clusters.' },
      { name: 'Video SEO Checklist', path: '/tools/video-seo-checklist', note: 'Audit metadata before publishing.' },
      { name: 'YouTube Tag Generator', path: '/tools/youtube-tag-generator', note: 'Build clean, focused video tags.' },
      { name: 'YouTube Hashtag Generator', path: '/tools/youtube-hashtag-generator', note: 'Generate relevant hashtag sets.' },
    ],
  },
  {
    slug: 'youtube-channel-setup-branding-checklist',
    category: 'channel-setup',
    title: 'YouTube Channel Setup Guide: Branding, Positioning & Dimensions',
    shortTitle: 'Channel Setup & Branding',
    description:
      'Step-by-step guide to choosing a clear channel name, writing a compelling About description, and preparing crisp banner and profile graphics.',
    readingTime: '5 min read',
    updatedDate: '2026-01-18',
    keyTakeaways: [
      'A memorable channel name is short, easy to spell aloud, and clearly hints at your niche or identity.',
      'Always design your banner inside the centered safe area so TV, desktop, and mobile views stay uncropped.',
      'State who the channel helps and what viewers can expect in the first two lines of your channel bio.',
    ],
    sections: [
      {
        heading: 'Choosing a Niche & Memorable Channel Name',
        paragraphs: [
          'New viewers decide whether to subscribe within seconds. A focused promise—such as practical tech tutorials, beginner photography, or concise physics explainers—makes it easy for visitors to understand your channel.',
          'Pick a name that looks crisp on mobile, works as an @handle, and leaves room for your topics to expand slightly over time.',
        ],
      },
      {
        heading: 'Recommended Banner & Profile Picture Dimensions',
        paragraphs: [
          'YouTube displays the same uploaded banner image differently across television, desktop, and smartphone screens.',
        ],
        bullets: [
          'Profile Picture: 800 × 800 px (PNG or JPG), cropped to a circle—keep icons centered with breathing room.',
          'Channel Banner: 2560 × 1440 px recommended (maximum file size 6 MB).',
          'All-Device Safe Area: Keep text and logos inside the centered 1546 × 423 px strip.',
        ],
      },
      {
        heading: 'Writing Your Channel About Description',
        paragraphs: [
          'Lead with the viewer benefit, list 2–3 core content pillars, mention your typical upload cadence if consistent, and include a clear contact email for legitimate inquiries.',
        ],
      },
    ],
    mistakes: [
      'Placing text near the left or right edges of a channel banner where mobile screens crop it out.',
      'Using low-contrast profile logos that become unreadable at 36×36 px beside comments.',
      'Leaving the channel About section blank or filled with vague slogans.',
    ],
    relatedToolPaths: [
      { name: 'Channel Name Generator', path: '/tools/channel-name-generator', note: 'Brainstorm niche-aligned name ideas.' },
      { name: 'Channel Description Generator', path: '/tools/channel-description-generator', note: 'Draft a clear About bio template.' },
      { name: 'Banner & Profile Checker', path: '/tools/youtube-banner-profile-checker', note: 'Preview safe crop zones locally.' },
    ],
  },
  {
    slug: 'video-optimization-export-captions-guide',
    category: 'video-optimization',
    title: 'Video Optimization Guide: Export Bitrate, Audio, Chapters & Subtitles',
    shortTitle: 'Video Optimization Guide',
    description:
      'Optimize video clarity, file size, audio bitrate, timestamp chapters, and SRT captions so uploads look sharp and keep viewers watching longer.',
    readingTime: '6 min read',
    updatedDate: '2026-01-20',
    keyTakeaways: [
      'Export clean H.264/MP4 files at recommended frame-rate bitrates so re-encoding preserves detail.',
      'Accurate SRT captions improve accessibility, mobile muted viewing, and spoken-word comprehension.',
      'Well-named video chapters help viewers jump straight to key moments and reduce early abandonment.',
    ],
    sections: [
      {
        heading: 'Video & Audio Bitrate Targets',
        paragraphs: [
          'Higher bitrate does not always look better once YouTube transcodes an upload, but exporting far below target softens fast motion and screen text.',
        ],
        bullets: [
          '1080p at 24–30 fps: ~8 Mbps target (12 Mbps at 48–60 fps).',
          '1440p at 24–30 fps: ~16 Mbps target (24 Mbps at 48–60 fps).',
          '4K (2160p) at 24–30 fps: ~35–45 Mbps target (53–68 Mbps at 48–60 fps).',
          'Stereo Audio: 48 kHz AAC-LC at 384 kbps for clean voice and music.',
        ],
      },
      {
        heading: 'Adding Chapters That Serve the Viewer',
        paragraphs: [
          'YouTube chapters require at least three timestamps starting at 00:00, listed in ascending order, with each chapter lasting 10 seconds or longer. Use concise, descriptive chapter labels instead of generic placeholders like "Part 1".',
        ],
      },
      {
        heading: 'Validating Subtitle (.SRT) Files Before Upload',
        paragraphs: [
          'Broken timecodes, overlapping cues, or missing sequence numbers can prevent subtitle files from importing cleanly. Running a quick local SRT validation catches formatting issues before upload.',
        ],
      },
    ],
    mistakes: [
      'Starting chapter lists at 00:15 instead of 00:00 (which disables YouTube chapters).',
      'Exporting voice-over tutorials with heavy background music competing with speech.',
      'Uploading auto-generated captions without checking spelling of names or technical steps.',
    ],
    relatedToolPaths: [
      { name: 'Video Bitrate Calculator', path: '/tools/video-bitrate-calculator', note: 'Estimate clean export bitrates by resolution.' },
      { name: 'Audio Bitrate Calculator', path: '/tools/audio-bitrate-calculator', note: 'Calculate audio export size and quality.' },
      { name: 'Chapter Timestamp Generator', path: '/tools/youtube-chapter-timestamp-generator', note: 'Format valid YouTube chapters fast.' },
      { name: 'SRT Subtitle Validator', path: '/tools/srt-subtitle-validator', note: 'Check timecodes and overlaps in-browser.' },
    ],
  },
  {
    slug: 'youtube-thumbnail-design-best-practices',
    category: 'thumbnails',
    title: 'YouTube Thumbnail Guide: Size, Safe Areas, Contrast & Mobile Readability',
    shortTitle: 'YouTube Thumbnail Guide',
    description:
      'Design clear, clickable 16:9 thumbnails that stay legible on small smartphone feeds while avoiding the bottom-right timestamp badge overlap.',
    readingTime: '5 min read',
    updatedDate: '2026-01-22',
    keyTakeaways: [
      'Always export thumbnails at 1280 × 720 px (16:9 aspect ratio) under 2 MB in JPG, PNG, or WebP.',
      'Limit on-image text to 2–4 bold words that complement—never repeat—your video title.',
      'Keep key subjects and text clear of the bottom-right corner where YouTube places the duration timestamp.',
    ],
    sections: [
      {
        heading: 'Core Technical Specifications',
        paragraphs: [
          'Consistent framing avoids black bars, blurry scaling, or rejected uploads across YouTube Studio.',
        ],
        bullets: [
          'Resolution: 1280 × 720 px minimum (1920 × 1080 px optional if kept under 2 MB).',
          'Aspect Ratio: 16:9.',
          'Maximum File Size: 2 MB.',
          'Safe Margin: Keep text and focal points slightly inside all four edges.',
        ],
      },
      {
        heading: 'The One-Second Mobile Glance Test',
        paragraphs: [
          'Most impressions appear on compact mobile screens or sidebar lists. Previewing your thumbnail at small width exposes cluttered backgrounds, thin fonts, and weak foreground-background contrast right away.',
        ],
        bullets: [
          'Focus on one clear visual idea per thumbnail.',
          'Use strong light/dark contrast between foreground text and background.',
          'Keep faces, icons, or product shots large enough to recognize at 168 px wide.',
        ],
      },
    ],
    mistakes: [
      'Pasting the entire video title onto the thumbnail in small text.',
      'Placing numbers or arrows under the bottom-right duration overlay.',
      'Overloading the frame with five unrelated badges, stickers, and glows.',
    ],
    relatedToolPaths: [
      { name: 'Thumbnail Size Checker', path: '/tools/youtube-thumbnail-size-checker', note: 'Verify exact dimensions and 2 MB limit.' },
      { name: 'Thumbnail Preview Tool', path: '/tools/youtube-thumbnail-preview-tool', note: 'Preview on desktop, mobile, and dark/light themes.' },
      { name: 'Thumbnail Safe Area Checker', path: '/tools/thumbnail-safe-area-checker', note: 'Check timestamp and edge overlap zones.' },
    ],
  },
  {
    slug: 'youtube-title-description-writing-guide',
    category: 'title-description',
    title: 'YouTube Title & Description Guide: Hooks, Structure & A/B Comparison',
    shortTitle: 'Titles & Descriptions Guide',
    description:
      'Write honest, high-clarity YouTube titles and structured video descriptions that earn clicks while keeping viewer expectations aligned with your video.',
    readingTime: '5 min read',
    updatedDate: '2026-01-24',
    keyTakeaways: [
      'Aim for clarity first: the viewer should immediately understand the topic and payoff.',
      'Treat the thumbnail and title as a pair—each should add context the other does not repeat.',
      'Place your summary, key link, and chapters near the top of the description above the fold.',
    ],
    sections: [
      {
        heading: 'Crafting Strong Titles Without Clickbait',
        paragraphs: [
          'Misleading titles spike initial clicks but destroy average view duration when viewers leave early. Strong titles pair a specific topic with a concrete outcome, timeframe, or format.',
        ],
        bullets: [
          'Lead with the most important words so mobile truncation never hides the topic.',
          'Compare two or three variations side-by-side before publishing.',
          'Cut filler adjectives that do not help the viewer decide to watch.',
        ],
      },
      {
        heading: 'Structuring an Effective Video Description',
        paragraphs: [
          'The first two lines show above the "Show more" toggle in search and watch pages. Use them to summarize what viewers will learn or experience.',
        ],
        bullets: [
          'Lines 1–2: Concise topic summary with the primary keyword.',
          'Next block: Helpful resource links or related videos/playlists.',
          'Chapters: Clean timestamped outline starting at 00:00.',
          'Hashtags: 2–3 relevant hashtags at the bottom.',
        ],
      },
    ],
    mistakes: [
      'Using ALL CAPS across every word in a title.',
      'Filling descriptions with walls of copied links or keyword paragraphs.',
      'Promising outcomes in the title that the video does not actually cover.',
    ],
    relatedToolPaths: [
      { name: 'YouTube Title Generator', path: '/tools/youtube-title-generator', note: 'Draft clear, structured title angles.' },
      { name: 'A/B Title Comparison Tool', path: '/tools/youtube-ab-title-comparison-tool', note: 'Compare clarity and length side-by-side.' },
      { name: 'YouTube Description Generator', path: '/tools/youtube-description-generator', note: 'Generate clean formatted descriptions.' },
    ],
  },
  {
    slug: 'youtube-analytics-metrics-explained',
    category: 'analytics',
    title: 'YouTube Analytics Guide: CTR, Retention, RPM vs CPM & Growth Ratios',
    shortTitle: 'YouTube Analytics Guide',
    description:
      'Learn what CTR, Average View Duration, RPM, CPM, and views-to-subscriber ratio actually measure—and how to diagnose weak videos accurately.',
    readingTime: '6 min read',
    updatedDate: '2026-01-26',
    keyTakeaways: [
      'High CTR with low retention usually signals a mismatch between your title/thumbnail promise and your intro.',
      'RPM reflects what you keep per 1,000 total views after platform revenue share; CPM measures advertiser spend per 1,000 ad impressions.',
      'Evaluate metrics against your own channel baseline and traffic source rather than chasing one universal number.',
    ],
    sections: [
      {
        heading: 'Diagnosing Packaging vs. Content Performance',
        paragraphs: [
          'Pair Click-Through Rate (CTR) and Average View Duration (AVD) together to spot your highest-leverage improvement on each upload.',
        ],
        bullets: [
          'Low CTR + Good Retention: Your video is engaging, so test clearer titles and thumbnails.',
          'Good CTR + Low Retention: Viewers wanted the topic, but the opening lost them—tighten the first 30 seconds.',
          'Both Low: Revisit topic demand, audience alignment, and video pacing.',
        ],
      },
      {
        heading: 'Understanding RPM vs. CPM for Revenue Planning',
        paragraphs: [
          'New creators often confuse CPM and RPM. CPM is advertiser cost per 1,000 monetized ad impressions before YouTube’s revenue share. RPM combines all monetized views, non-monetized views, Premium share, and memberships into a practical per-1,000-views creator metric.',
        ],
      },
      {
        heading: 'Tracking Engagement & Conversion Signals',
        paragraphs: [
          'Engagement rate (likes, comments, shares relative to views) and views-to-subscriber conversion help identify which topics resonate deeply enough to earn returning viewers.',
        ],
      },
    ],
    mistakes: [
      'Comparing a video’s Browse CTR directly against a Search CTR without splitting traffic sources.',
      'Assuming one viral video’s RPM applies across every niche or season.',
      'Checking analytics every 10 minutes instead of reviewing 7-day and 28-day trends.',
    ],
    relatedToolPaths: [
      { name: 'CTR Calculator', path: '/tools/click-through-rate-calculator', note: 'Compute click-through rate from impressions.' },
      { name: 'Audience Retention Calculator', path: '/tools/audience-retention-calculator', note: 'Measure average view duration percentage.' },
      { name: 'RPM / CPM Calculator', path: '/tools/youtube-rpm-cpm-calculator', note: 'Model revenue per thousand views cleanly.' },
      { name: 'Views to Subscribers Calculator', path: '/tools/views-to-subscribers-calculator', note: 'Track viewer-to-subscriber conversion.' },
    ],
  },
  {
    slug: 'youtube-shorts-creation-pacing-guide',
    category: 'shorts',
    title: 'YouTube Shorts Guide: Vertical Framing, Hook Timing & Retention Pacing',
    shortTitle: 'YouTube Shorts Guide',
    description:
      'Plan crisp vertical 9:16 YouTube Shorts with strong opening hooks, uncluttered framing, readable captions, and intentional pacing.',
    readingTime: '5 min read',
    updatedDate: '2026-01-28',
    keyTakeaways: [
      'Export vertical 9:16 frames (1080 × 1920 px) and keep titles/captions away from right-side icons and bottom UI.',
      'Hook viewers visually and verbally within the first 1–2 seconds—skip logo intros entirely.',
      'Cut filler pauses so every second moves the story, tip, or payoff forward.',
    ],
    sections: [
      {
        heading: 'Framing & Aspect Ratio Rules for Shorts',
        paragraphs: [
          'Shorts perform best in full vertical 9:16 (1080 × 1920 px) so they fill the mobile screen without black borders. Square 1:1 exports also qualify, though vertical framing maximizes screen presence.',
        ],
        bullets: [
          'Keep subtitles centered horizontally inside the middle safe band.',
          'Avoid placing critical visuals behind the right-side like/comment buttons or bottom title bar.',
          'Test legibility on a smartphone before posting.',
        ],
      },
      {
        heading: 'Pacing a Short from Hook to Loop',
        paragraphs: [
          'Because viewers can swipe away instantaneously, open directly with the main question, reveal, or action. Structure the body into short visual beats every 2–4 seconds and end cleanly—either with a concise takeaway or a bridge to a full long-form video.',
        ],
      },
    ],
    mistakes: [
      'Adding a 3-second channel intro animation at the start of a Short.',
      'Cropping horizontal tutorials carelessly so key buttons or faces disappear off-screen.',
      'Using tiny captions tucked near the bottom description overlay.',
    ],
    relatedToolPaths: [
      { name: 'Shorts Aspect Ratio Checker', path: '/tools/shorts-aspect-ratio-checker', note: 'Validate 9:16 vertical dimensions.' },
      { name: 'Shorts Duration Planner', path: '/tools/youtube-shorts-duration-planner', note: 'Plan spoken word pacing by length.' },
      { name: 'Aspect Ratio Calculator', path: '/tools/youtube-aspect-ratio-calculator', note: 'Convert crop dimensions accurately.' },
    ],
  },
  {
    slug: 'youtube-publishing-schedule-checklist-guide',
    category: 'publishing',
    title: 'Video Publishing Guide: Consistent Schedules, Time Zones & Checklists',
    shortTitle: 'Video Publishing Guide',
    description:
      'Build a realistic upload cadence you can sustain, coordinate publishing times across viewer time zones, and prevent pre-launch mistakes.',
    readingTime: '5 min read',
    updatedDate: '2026-01-30',
    keyTakeaways: [
      'A sustainable bi-weekly or weekly schedule beats an intense sprint that ends in burnout.',
      'Schedule uploads slightly ahead of your audience’s peak activity window to allow processing and notifications.',
      'Keep a repeatable pre-publish checklist for thumbnails, audio, captions, links, and end screens.',
    ],
    sections: [
      {
        heading: 'Building a Realistic Upload Schedule',
        paragraphs: [
          'Consistency trains both your workflow and returning viewers. Plan backward from your publish date with realistic buffers for scripting, filming, editing, thumbnail design, and quality review.',
        ],
      },
      {
        heading: 'Planning Publish Times Across Time Zones',
        paragraphs: [
          'If your audience spans multiple regions, identify where the majority of active viewers live in YouTube Studio’s Audience tab, then convert that window to your local clock. Upload as Unlisted first so HD processing and checks finish before going Public.',
        ],
      },
      {
        heading: 'Essential Pre-Publish Checklist',
        paragraphs: [
          'Run a quick final pass before switching any upload to Public:',
        ],
        bullets: [
          'Play back audio/video checkpoints for glitches or spelling errors.',
          'Confirm custom thumbnail, concise title, chapters, and description links.',
          'Attach an end screen, relevant card, and playlist.',
          'Upload and verify closed captions (.SRT).',
        ],
      },
    ],
    mistakes: [
      'Publishing immediately after upload while HD/4K processing is still running.',
      'Over-committing to daily uploads when editing quality visibly drops.',
      'Forgetting to add newly published videos to their matching series playlist.',
    ],
    relatedToolPaths: [
      { name: 'Upload Schedule Planner', path: '/tools/youtube-upload-schedule-planner', note: 'Build a repeatable upload calendar.' },
      { name: 'Video Upload Time Calculator', path: '/tools/video-upload-time-calculator', note: 'Estimate upload duration by file size & speed.' },
      { name: 'Video File Size Estimator', path: '/tools/video-file-size-estimator', note: 'Forecast export storage before uploading.' },
    ],
  },
  {
    slug: 'youtube-scripting-production-workflow-tutorial',
    category: 'creator-tutorials',
    title: 'YouTube Creator Tutorial: Repeatable Script Outlining & Production Flow',
    shortTitle: 'Creator Scripting Tutorial',
    description:
      'Turn raw video ideas into tight, engaging scripts using a repeatable hook–value–payoff outline that speeds up filming and editing.',
    readingTime: '6 min read',
    updatedDate: '2026-02-01',
    keyTakeaways: [
      'Outline your video’s final payoff first, then write a concise opening hook that sets it up clearly.',
      'Bullet-point talking sections often sound more natural on camera than word-for-word reading.',
      'Estimate speaking length from word count (~130–160 words/min) before setting up lights and camera.',
    ],
    sections: [
      {
        heading: 'The 4-Part Creator Script Structure',
        paragraphs: [
          'Most high-retention educational and tutorial videos follow a clear sequence that respects the viewer’s time:',
        ],
        bullets: [
          'Hook (0–20s): Confirm the topic, show the result, and explain why it matters.',
          'Context (20–45s): Give only the setup needed to follow the steps.',
          'Core Value (Main Body): Deliver 3–5 clear, logically ordered points with visual demonstrations.',
          'Wrap & Next Step: Summarize briefly and point directly to one relevant next video.',
        ],
      },
      {
        heading: 'Batching Ideas & Cutting Production Friction',
        paragraphs: [
          'Separate creative phases: brainstorm 10 ideas in one sitting, outline two videos back-to-back, record with consistent lighting, and edit using reusable lower-thirds and chapter templates.',
        ],
      },
    ],
    mistakes: [
      'Writing long throat-clearing introductions before addressing the video’s actual topic.',
      'Recording without checking runtime or word pacing first.',
      'Trying to cover three unrelated tutorials inside one sprawling upload.',
    ],
    relatedToolPaths: [
      { name: 'Video Script Outline Generator', path: '/tools/video-script-outline-generator', note: 'Generate a structured hook-to-CTA outline.' },
      { name: 'Video Idea Generator', path: '/tools/youtube-video-idea-generator', note: 'Brainstorm practical topics by niche.' },
      { name: 'Video Duration Calculator', path: '/tools/video-duration-calculator', note: 'Convert word counts and clips into runtime.' },
    ],
  },
  {
    slug: 'youtube-channel-growth-monetization-roadmap',
    category: 'channel-growth',
    title: 'Channel Growth Educational Guide: Milestones, Playlists & Monetization Readiness',
    shortTitle: 'Channel Growth Roadmap',
    description:
      'A grounded educational roadmap for turning consistent uploads into returning audiences, tracking watch-hour milestones, and planning revenue goals realistically.',
    readingTime: '6 min read',
    updatedDate: '2026-02-03',
    keyTakeaways: [
      'Growth compounds when viewers binge connected series instead of bouncing after a single isolated video.',
      'Track milestone velocity (weekly watch hours & net subscribers) instead of checking raw totals daily.',
      'Model revenue goals conservatively with realistic RPM ranges and diversify beyond ad revenue alone.',
    ],
    sections: [
      {
        heading: 'Focusing on Repeatable Series & Playlists',
        paragraphs: [
          'Channels that scale steadily organize uploads into clear series with consistent thumbnail styling and logical next-video links. When one viewer watches three videos in a row, session quality and subscriber trust climb together.',
        ],
      },
      {
        heading: 'Tracking Watch Time & Monetization Milestones',
        paragraphs: [
          'Rather than guessing when a channel might reach Partner Program eligibility thresholds, compute the gap between current public watch hours, subscriber count, and your realistic weekly output. Update projections monthly as your average video performance improves.',
        ],
      },
      {
        heading: 'Setting Realistic Revenue Expectations',
        paragraphs: [
          'Ad earnings vary widely by niche, geography, season, and video length. Treat earnings calculators as scenario-planning ranges—never guarantees—and focus first on serving a clear audience consistently.',
        ],
      },
    ],
    mistakes: [
      'Chasing unrelated viral trends that attract viewers who never watch your core topics.',
      'Relying on sub-for-sub or inactive audiences that hurt click-through rate.',
      'Ignoring retention feedback from earlier uploads before filming the next batch.',
    ],
    relatedToolPaths: [
      { name: 'Monetization Calculator', path: '/tools/youtube-monetization-calculator', note: 'Track eligibility milestones and gaps.' },
      { name: 'Watch Time Calculator', path: '/tools/youtube-watch-time-calculator', note: 'Convert views and duration to watch hours.' },
      { name: 'Subscriber Growth Calculator', path: '/tools/subscriber-growth-calculator', note: 'Project subscriber milestones at current pace.' },
      { name: 'Earnings Calculator', path: '/tools/youtube-earnings-calculator', note: 'Model realistic ad revenue ranges.' },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuideCategoryById(id: GuideCategoryId): GuideCategory | undefined {
  return GUIDE_CATEGORIES.find((c) => c.id === id);
}
