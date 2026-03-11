import path from 'path';

// ─── File System Paths ───
export const CONFIG_FILE_PATH = path.join(process.cwd(), 'acc.config.json');
export const SPRINT_FILE_NAME = '01-active-sprint.md';
export const AGENT_BRAIN_DIR = '.agent';
export const PLANNING_DIR = 'planning';

// ─── Task Parsing ───
// Regex for parsing task lines in sprint markdown
// Matches: `- [ ] Task text`, `* [x] Task text`, `  - [!] Task text`, etc.
export const TASK_REGEX = /^(\s*[-*])?\s*\[([ x>\-!])\]\s+(.+)$/;

// Status markers — maps marker characters to semantic statuses
export const STATUS_MARKERS = {
  PENDING:  ' ',
  COMPLETE: 'x',
  ACTIVE:   '>',
  DEFERRED: '-',
  BLOCKED:  '!',
} as const;
