export const volumeOptions = [
  "Pilot order / sample",
  "1 container / month",
  "2–5 containers / month",
  "5+ containers / month",
  "Just exploring / first order",
] as const;

export type VolumeOption = (typeof volumeOptions)[number];
