import type { Project, Worktree } from '@/transport';

export function worktreesForList(project: Project): Worktree[] {
  const worktrees = project.worktrees ?? [];
  return worktrees.length > 1 ? worktrees : [];
}
