export const MAX_FILE_SIZE_BYTES = 409600;
export const MIN_FILE_SIZE_BYTES = 1024;
export const COST_PER_BYTE = 0.0002;

export const TIME_UNITS = [
  { value: 'millisecond', label: 'Millisecond', multiplier: 0.001 },
  { value: 'second', label: 'Second', multiplier: 1 },
  { value: 'minute', label: 'Minute', multiplier: 60 },
  { value: 'hour', label: 'Hour', multiplier: 3600 },
  { value: 'day', label: 'Day', multiplier: 86400 },
  { value: 'week', label: 'Week', multiplier: 604800 },
  { value: 'month', label: 'Month', multiplier: 2592000 },
  { value: 'year', label: 'Year', multiplier: 31536000 },
];

export const cleanBase64 = (base64: string) => base64.replace(/^data:image\/\w+;base64,/, '');
export const bytesToKB = (bytes: number) => (bytes / 1024).toFixed(2);