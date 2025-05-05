export function getStringAfterComma(input: string): string {
  const commaIndex = input.indexOf(',');
  if (commaIndex === -1) return input;
  return input.substring(commaIndex + 1);
}