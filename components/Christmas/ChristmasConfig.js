export const CHRISTMAS_CONFIG = {
  enabled: true,
  previewMode: true,

  startDate: "2026-12-20T00:00:00+05:30",
  endDate: "2026-12-27T00:00:00+05:30",

  snowCount: 45,
  goldDustCount: 18,

  // Wait for homepage logo animation
  animationDelay: 2500,
};

export function isChristmasActive() {
  const c = CHRISTMAS_CONFIG;
  const now = Date.now();
  return c.enabled && (c.previewMode || (now >= Date.parse(c.startDate) && now < Date.parse(c.endDate)));
}
