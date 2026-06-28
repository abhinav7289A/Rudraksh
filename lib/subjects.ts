export function encodeSubjects(subjects: string[]): string {
  return JSON.stringify(subjects);
}

export function decodeSubjects(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}