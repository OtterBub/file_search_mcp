import { Stats } from 'fs';

export interface FileTimes {
  modified: number; // ms
  created: number; // ms
}

export function getFileTimes(stats: Stats): FileTimes {
  return {
    modified: stats.mtimeMs,
    created: stats.birthtimeMs
  };
}
