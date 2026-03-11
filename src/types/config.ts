import { z } from 'zod';

// ─── Zod Schemas ───

export const ProjectConfigSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  path: z.string().min(1).refine(
    (p) => /^([A-Za-z]:[\\/]|\/)/u.test(p),
    { message: 'Project path must be absolute — no ~ or relative paths.' },
  ),
  command: z.string().min(1),
  enabled: z.boolean(),
});

export const AccConfigSchema = z.object({
  projects: z.array(ProjectConfigSchema),
});

// ─── TypeScript Types (inferred from Zod) ───

export type ProjectConfig = z.infer<typeof ProjectConfigSchema>;
export type AccConfig = z.infer<typeof AccConfigSchema>;
