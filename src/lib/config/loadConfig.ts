import 'server-only';

import { readFileSync } from 'fs';
import { CONFIG_FILE_PATH } from '@/lib/constants';
import { AccConfigSchema } from '@/types/config';
import type { AccConfig } from '@/types/config';

/**
 * Reads and validates acc.config.json from the project root.
 *
 * - Throws if file is missing or unreadable
 * - Throws if schema validation fails (Zod)
 * - Returns only enabled projects by default
 */
export function loadConfig(includeDisabled = false): AccConfig {
  const raw = readFileSync(CONFIG_FILE_PATH, 'utf-8');
  const parsed = JSON.parse(raw);
  const config = AccConfigSchema.parse(parsed);

  if (includeDisabled) {
    return config;
  }

  return {
    projects: config.projects.filter((p) => p.enabled),
  };
}
