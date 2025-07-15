export function getStringAfterDot(input: string): string {
  const dotIndex = input.indexOf('.');
  if (dotIndex === -1) return input;
  return input.substring(dotIndex + 1);
}