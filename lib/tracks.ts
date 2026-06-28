export const TRACKS = ["IELTS", "JEE / NEET", "UPSC"] as const;
export type Track = (typeof TRACKS)[number];

export const TRACK_COLORS: Record<Track, string> = {
  IELTS: "#10b981",
  "JEE / NEET": "#0ea5e9",
  UPSC: "#6366f1",
};

export function isTrack(value: string): value is Track {
  return (TRACKS as readonly string[]).includes(value);
}

export function trackColor(track: string): string {
  return isTrack(track) ? TRACK_COLORS[track] : "#64748b";
}