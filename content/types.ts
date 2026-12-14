export type ArtVariant =
  | "arch"
  | "grid"
  | "type"
  | "bottle"
  | "cards"
  | "disc"
  | "boxes"
  | "browser"
  | "ceramic"
  | "ribbon"
  | "poster"
  | "portrait";

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  art: ArtVariant;
  /** Real cover image — falls back to the generated art when absent. */
  cover?: string;
  /** Folder holding the full case for this discipline. */
  driveUrl?: string;
};

export type Project = {
  slug: string;
  category: string;
  title: string;
  client: string;
  tagline: string;
  description: string;
  year: number;
  deliverables: string[];
  art: ArtVariant;
  /** Real cover image — falls back to the generated art when absent. */
  cover?: string;
  /**
   * Local cover in `public/work/` (e.g. `/work/ambidexters.png`). Takes priority
   * over `cover`, so a supplied image can be dropped in without touching Drive.
   */
  localCover?: string;
  /** Extra shots shown on the project page. */
  gallery?: string[];
  /** Folder holding the full case on Google Drive. */
  driveUrl?: string;
  featured?: boolean;
  /** Optional Behance / Drive link. Leave undefined to route enquiries to WhatsApp. */
  externalUrl?: string;
};

export type WebProject = {
  slug: string;
  title: string;
  description: string;
  year: number;
  tech: string[];
  liveUrl?: string;
  art: ArtVariant;
  /** Real cover image in `public/` — falls back to the generated art when absent. */
  cover?: string;
  featured?: boolean;
};

export type Service = {
  slug: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  includes: string[];
  whatsappTemplate: string;
  featured?: boolean;
  badge?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  art: ArtVariant;
  body: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};
