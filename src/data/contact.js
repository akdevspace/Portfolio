/**
 * CONTACT & COMMUNICATION DATA STORE
 * Centralized registry for direct communication channels and social coordinates.
 * When real contact details are available, simply populate `primaryEmail`
 * and social URLs; the transmission bay and social slots will automatically
 * activate without modifying component code.
 */

export const CONTACT_TELEMETRY = {
  catalogId: "CATALOG / 005",
  channelProtocol: "DIRECT ELECTRONIC MAIL",
  formatSpec: "RFC 5322 MIME",
  status: "CHANNEL LATENT // AWAITING CONFIGURATION",
  version: "2026.1",
};

// Set to actual email string (e.g. "curator@evolutionarchive.com") to activate copy & mailto interactions
export const contactConfig = {
  primaryEmail: null,
  emailPlaceholder: "[CONTACT EMAIL — PENDING INGESTION]",
  defaultSubject: "INQUIRY // EVOLUTION ARCHIVE",
  availability: {
    status: "UNCONFIRMED",
    label: "AVAILABILITY: UNCONFIRMED",
    description:
      "Engagement capacity, advisory availability, and creative collaboration status are currently unconfirmed. Inquiries are reviewed selectively on a case-by-case basis.",
  },
  socialCoordinates: [
    {
      id: "github",
      index: "NODE 01",
      platform: "GITHUB",
      domain: "CODE REPOSITORIES & OPEN SOURCE",
      url: null, // Set to "https://github.com/..." to activate
    },
    {
      id: "twitter",
      index: "NODE 02",
      platform: "X / TWITTER",
      domain: "MICRO-DISCOURSE & REAL-TIME LOGS",
      url: null, // Set to "https://x.com/..." to activate
    },
    {
      id: "linkedin",
      index: "NODE 03",
      platform: "LINKEDIN",
      domain: "PROFESSIONAL & INDUSTRY NETWORK",
      url: null, // Set to "https://linkedin.com/in/..." to activate
    },
    {
      id: "arena",
      index: "NODE 04",
      platform: "ARE.NA / READ.CV",
      domain: "VISUAL INDEXES & CREATIVE RESUME",
      url: null, // Set to profile URL to activate
    },
  ],
};
