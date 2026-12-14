export type Locale = "ja" | "en" | "ko";

export type WorkCategory =
  | "all"
  | "cg-integration"
  | "set-extension"
  | "keying"
  | "rotoscoping"
  | "cleanup";

export interface LocalizedText {
  ja: string;
  en: string;
  ko: string;
}

export interface NodeGroupNote {
  id: string;
  backdropColor: string;
  title: string;
  description: LocalizedText;
}

export interface LayerIssue {
  subtitle?: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  mediaType?: "image" | "video" | "demo";
  src?: string;
  demoVariant?: "plate" | "key" | "cg" | "final";
  secondaryMediaType?: "image" | "video" | "demo" | "none";
  secondarySrc?: string;
  secondaryDemoVariant?: "plate" | "key" | "cg" | "final";
  tertiaryMediaType?: "image" | "video" | "demo";
  tertiarySrc?: string;
  compareSlider?: boolean;
  autoToggle?: boolean;
  sideBySideCompare?: boolean;
  actionLink?: {
    toolSlug: string;
    label: LocalizedText;
  };
}

export interface AovPassItem {
  id: string;
  label: string;
  src: string;
}

export interface BreakdownLayer {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  issues?: LayerIssue[];
  aovPasses?: AovPassItem[];
  modelSrc?: string;
  mediaType: "image" | "video" | "demo";
  src?: string;
  demoVariant?: "plate" | "key" | "cg" | "final";
}

export interface WorkItem {
  slug: string;
  category: Exclude<WorkCategory, "all">;
  categories?: Exclude<WorkCategory, "all">[];
  title: LocalizedText;
  shortSummary: LocalizedText;
  tools: string[];
  tags: string[];
  duration?: LocalizedText;
  spec: {
    frames: string;
    resolution: string;
    colorSpace: string;
    role: LocalizedText;
  };
  beforeAfter: {
    beforeLabel: string;
    afterLabel: string;
    beforeSrc?: string;
    afterSrc?: string;
    mediaType: "image" | "video" | "demo";
    demoTheme: "neon-keying" | "wire-cleanup" | "mech-cg" | "city-extension";
  };
  layers: BreakdownLayer[];
  challenge: LocalizedText;
  solution: LocalizedText;
  nodeGraph: {
    imageSrc?: string;
    summary: LocalizedText;
    groups: NodeGroupNote[];
  };
}

export interface ShowreelShot {
  timecode: string;
  seconds: number;
  title: LocalizedText;
  category: string;
  slug: string;
}
