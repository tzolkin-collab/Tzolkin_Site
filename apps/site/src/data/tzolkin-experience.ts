export interface FramesVariantSpec {
  readonly count: number;
  readonly pattern: string;
}

export interface FramesManifest {
  readonly desktop: FramesVariantSpec;
  readonly mobile: FramesVariantSpec;
}

export interface CreativeReelItem {
  readonly index: number;
  readonly slotLabel: string;
  readonly placeholderLabel: string;
  readonly videoSrc: string;
  readonly title: string;
  readonly description: string;
}

export interface HeroPhoneReelItem {
  readonly mediaType?: "video" | "image";
  readonly src: string;
  readonly poster: string;
  readonly slotLabel: string;
  readonly kicker: string;
  readonly title: string;
  readonly description: string;
  readonly caption: string;
  readonly likes: string;
  readonly comments: string;
  readonly shares: string;
}

export const HERO_PHONE_REELS: readonly HeroPhoneReelItem[] = [
  {
    mediaType: "image",
    src: "/reels/hero/hero-photo-01.jpg",
    poster: "/reels/hero/hero-photo-01.jpg",
    slotLabel: "01 / 07",
    kicker: "MACRO PRODUCT · 9:16",
    title: "MACRO PRODUCT DEMO",
    description:
      "Hyper-detailed synthetic liquid and texture visuals engineered to stop the scroll in skincare and wellness feeds at sub-$15 CPA.",
    caption: "Macro serum studio frame · Engineered for sub-$15 CPA.",
    likes: "48.2K",
    comments: "1.4K",
    shares: "12.6K",
  },
  {
    mediaType: "image",
    src: "/reels/hero/hero-photo-02.jpg",
    poster: "/reels/hero/hero-photo-02.jpg",
    slotLabel: "02 / 07",
    kicker: "PERFORMANCE PAID SOCIAL",
    title: "KINETIC FOOTWEAR DROP",
    description:
      "High-contrast synthetic product photography and dynamic liquid freeze frames built for high-retention cold traffic without studio shoots.",
    caption: "Kinetic footwear drop · Zero-shoot paid social visual.",
    likes: "31.7K",
    comments: "842",
    shares: "6.4K",
  },
  {
    src: "/reels/hero/hero-03.mp4",
    poster: "/reels/hero/hero-03.webp",
    slotLabel: "03 / 07",
    kicker: "PATTERN INTERRUPT",
    title: "HIGH-SPEED ACTION HOOK",
    description:
      "Zero-shoot kinetic pacing engineered to trigger instant pattern interruption in the first 3 seconds of the feed.",
    caption: "Kinetic rhythm hook · Built to hold the first 3s.",
    likes: "64.9K",
    comments: "2.1K",
    shares: "15.3K",
  },
  {
    src: "/reels/hero/hero-04.mp4",
    poster: "/reels/hero/hero-04.webp",
    slotLabel: "04 / 07",
    kicker: "HIGH-TICKET LEAD GEN",
    title: "ARCHITECTURAL BROKER TAKES",
    description:
      "Tactile real-estate studio scenes and presenter angles built to qualify high-intent buyers without production bottlenecks.",
    caption: "Broker creative takes · Zero-shoot conversion velocity.",
    likes: "22.5K",
    comments: "618",
    shares: "4.9K",
  },
  {
    src: "/reels/hero/hero-05.mp4",
    poster: "/reels/hero/hero-05.webp",
    slotLabel: "05 / 07",
    kicker: "SYNTHETIC PRODUCT",
    title: "INDUSTRIAL DESIGN HERO",
    description:
      "Precision optical lighting and impossible camera moves crafted to sustain budget scale without creative fatigue.",
    caption: "Synthetic hero cut · Precision lighting for paid social.",
    likes: "39.4K",
    comments: "934",
    shares: "7.8K",
  },
  {
    src: "/reels/hero/hero-06.mp4",
    poster: "/reels/hero/hero-06.webp",
    slotLabel: "06 / 07",
    kicker: "IMPOSSIBLE 3D MECHANISM",
    title: "AI VISUAL SEQUENCE",
    description:
      "Synthetic visual storytelling that demonstrates product allure beyond what live-action studio cameras can capture.",
    caption: "AI visual sequence · Engineered for thumbstop scale.",
    likes: "53.1K",
    comments: "1.7K",
    shares: "11.2K",
  },
  {
    mediaType: "image",
    src: "/reels/hero/hero-photo-07.jpg",
    poster: "/reels/hero/hero-photo-07.jpg",
    slotLabel: "07 / 07",
    kicker: "SENSORY AD VISUAL",
    title: "SENSORY POUR VISUAL",
    description:
      "Tactile beverage and texture imagery scaled across dozens of winning hooks—ready to test in five business days.",
    caption: "Sensory pour studio frame · High-retention ad creative.",
    likes: "71.8K",
    comments: "2.9K",
    shares: "19.4K",
  },
];

export interface EngagementSpec {
  readonly label: string;
  readonly value: string;
}

export type EngagementTrackId = "test-batch" | "scale-engine";

export interface EngagementTrack {
  readonly id: EngagementTrackId;
  readonly title: string;
  readonly cadence: string;
  readonly description: string;
  readonly deliverableTitle: string;
  readonly deliverableMetric: string;
  readonly deliverableSub: string;
  readonly matrixLayers: readonly string[];
  readonly specs: readonly EngagementSpec[];
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly variant: "primary" | "ghost";
}

export const FRAMES_MANIFEST: FramesManifest = {
  desktop: {
    count: 0,
    pattern: "/frames/desktop/frame-{index}.webp",
  },
  mobile: {
    count: 0,
    pattern: "/frames/mobile/frame-{index}.webp",
  },
};

export const CREATIVE_REELS: readonly CreativeReelItem[] = [
  {
    index: 0,
    slotLabel: "SLOT 01",
    placeholderLabel: "VIDEO PLACEHOLDER 01",
    videoSrc: "/reels/reel-01.mp4",
    title: "MACRO PRODUCT DEMO",
    description:
      "Hyper-detailed synthetic liquid and texture visuals engineered to stop the scroll in skincare and wellness feeds.",
  },
  {
    index: 1,
    slotLabel: "SLOT 02",
    placeholderLabel: "VIDEO PLACEHOLDER 02",
    videoSrc: "/reels/reel-02.mp4",
    title: "HIGH-SPEED ACTION HOOK",
    description:
      "Zero-shoot kinetic product sequences built to trigger instant pattern interruption in the first 3 seconds.",
  },
  {
    index: 2,
    slotLabel: "SLOT 03",
    placeholderLabel: "VIDEO PLACEHOLDER 03",
    videoSrc: "/reels/reel-03.mp4",
    title: "SENSORY POUR VISUAL",
    description:
      "Tactile slow-motion beverage and texture cinematography designed for high-retention paid social ads.",
  },
  {
    index: 3,
    slotLabel: "SLOT 04",
    placeholderLabel: "VIDEO PLACEHOLDER 04",
    videoSrc: "/reels/reel-04.mp4",
    title: "IMPOSSIBLE 3D MECHANISM",
    description:
      "Microscopic ingredient and formulation renders that demonstrate product efficacy beyond live-action cameras.",
  },
  {
    index: 4,
    slotLabel: "SLOT 05",
    placeholderLabel: "VIDEO PLACEHOLDER 05",
    videoSrc: "/reels/reel-05.mp4",
    title: "INDUSTRIAL DESIGN HERO",
    description:
      "Precision hardware lighting and optical refraction frames tailored for consumer tech and SaaS launches.",
  },
  {
    index: 5,
    slotLabel: "SLOT 06",
    placeholderLabel: "VIDEO PLACEHOLDER 06",
    videoSrc: "/reels/reel-06.mp4",
    title: "CINEMATIC B-ROLL VSL",
    description:
      "Atmospheric architectural and lifestyle backdrops crafted for high-ticket lead generation and VSL funnels.",
  },
];

export const MANIFESTO_LINES: readonly string[] = [
  "Most ad accounts die from creative fatigue, not media buying.",
  "We engineer synthetic video built to hold the first three seconds—for skincare, consumer apps, performance agencies, and high-ticket VSLs.",
  "No shoots. No studio bottlenecks. Thirty variations ready to test in five days.",
  "Only the frame in focus earns the click.",
];

export const ENGAGEMENT_TRACKS: readonly EngagementTrack[] = [
  {
    id: "test-batch",
    title: "Test Batch",
    cadence: "5 BUSINESS DAYS",
    description:
      "Ten complete creatives across three hook variations—thirty launch-ready 9:16 and 4:5 masters built to test against your current control.",
    deliverableTitle: "SPRINT MATRIX",
    deliverableMetric: "30 MASTERS",
    deliverableSub: "10 CONCEPTS × 3 HOOKS · 9:16 + 4:5",
    matrixLayers: ["HOOK VARIATION A", "HOOK VARIATION B", "HOOK VARIATION C"],
    specs: [
      { label: "Output", value: "30 ad assets (10 concepts × 3 hooks)" },
      { label: "Formats", value: "9:16 vertical & 4:5 feed masters" },
      { label: "Commitment", value: "Single fixed sprint, zero retainer" },
    ],
    ctaLabel: "Book Test Batch",
    ctaHref: "mailto:hello@tzolkin.studio?subject=TZOLKIN%20Test%20Batch",
    variant: "primary",
  },
  {
    id: "scale-engine",
    title: "Scale Engine",
    cadence: "WEEKLY SPRINTS",
    description:
      "Forty to sixty synthetic assets every month, iterated weekly around what actually holds thumbstop and lowers CPA in your ad account.",
    deliverableTitle: "WEEKLY CADENCE",
    deliverableMetric: "40–60 / MO",
    deliverableSub: "4 WEEKLY SPRINTS · VISUAL LOCK",
    matrixLayers: ["WEEK 01", "WEEK 02", "WEEK 03", "WEEK 04"],
    specs: [
      { label: "Volume", value: "40–60 new assets per month" },
      { label: "Cadence", value: "Weekly iteration off live account winners" },
      { label: "Continuity", value: "Dedicated product render & visual lock" },
    ],
    ctaLabel: "Apply for Scale Engine",
    ctaHref: "mailto:hello@tzolkin.studio?subject=TZOLKIN%20Scale%20Engine",
    variant: "ghost",
  },
];
