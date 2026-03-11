// ─── Sprint Data Types ───

export type TaskStatus = 'pending' | 'blocked' | 'active' | 'complete' | 'deferred';

export interface Task {
  raw: string;            // original markdown line
  status: TaskStatus;     // parsed from [ ] [!] [>] [x] [-]
  text: string;           // task description, stripped of marker
  section: string;        // heading the task lives under
}

export interface ProjectSprint {
  projectId: string;
  projectName: string;
  projectPath: string;
  isOnline: boolean;      // can the path be accessed?
  isRunning: boolean;     // is an agent currently executing?
  tasks: Task[];
  sprintFile: string | null; // absolute path to 01-active-sprint.md
  lastScanned: Date;
}
