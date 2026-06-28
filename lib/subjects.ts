// Postgres has native String[] support, so these are now identity helpers
// kept for API stability. They no-op now.
export function encodeSubjects(subjects: string[]): string[] {
  return subjects;
}

export function decodeSubjects(raw: string[] | string): string[] {
  if (Array.isArray(raw)) return raw;
  // Defensive: handle old JSON-encoded values if any leak in
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}