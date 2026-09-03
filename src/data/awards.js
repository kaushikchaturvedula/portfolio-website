// Accolades, kept in their own module so a page can cite one without
// pulling in `projects.js` (and with it every project's artwork import).

export const forgeAward = {
  title: "Awarded the Top 10 Honorable Mention Prize",
  event: "Global AI Hackathon Series with Qwen Cloud (Alibaba Cloud)",
  participants: "8,462 participants",
  // Condensed forms for the ribbon and the hero pill, where space is tight.
  // `title` above carries the exact prize name and sits directly beneath the
  // ribbon on the card, so the short form stays a headline rather than the claim.
  rank: "Winner",
  eventShort: "Global AI Hackathon",
  devpost: "https://devpost.com/software/forge-field-operations-real-time-guidance-engine",
  devpostTitle: "FORGE — Field Operations Real-time Guidance Engine",
};

export default forgeAward;
