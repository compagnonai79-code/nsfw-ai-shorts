/* nsfw-ai-shorts.com — settings */
module.exports = {
  name: "NSFW AI Shorts",
  domain: "https://nsfw-ai-shorts.com",
  /* Candy affiliate: code + Sub ID (max 8 characters) for this site */
  affiliate: { via: "ic3p7r", subid: "aishorts", link: "https://candyai.gg/home2?via=ic3p7r&fp_sid=aishorts" },
  /* home grid: how many posters load without lazy-loading */
  eager: 6,
  /* poster widths asked from Candy's image CDN */
  cardW: 360, heroW: 640, faceW: 240,
  /* star pages with fewer series than this are noindex (still linked) */
  starIndexMin: 2,
  /* Candy Premium facts shown in the guide (checked on candy.ai) */
  premium: { tokensPerMonth: 100, yearly: "3.99", monthly: "13.99", currency: "€", checked: "2026-12-02" }
};
