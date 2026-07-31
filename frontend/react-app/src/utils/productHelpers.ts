export const parseJsonArray = (value?: string): string[] => {
  try {
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
};