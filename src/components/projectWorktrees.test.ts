import { worktreesForList } from './projectWorktrees';

import type { Project, Worktree } from '@/transport';

const worktree = (id: string, isPrimary: boolean): Worktree => ({
  id,
  name: id,
  path: `/repo/${id}`,
  branch: id,
  isPrimary,
  canBeRemoved: !isPrimary,
  createdAt: '2020-01-01T00:00:00Z',
});

const project = (worktrees?: Worktree[]): Project => ({
  id: 'p',
  name: 'project',
  path: '/repo',
  sortOrder: 0,
  createdAt: '2020-01-01T00:00:00Z',
  worktrees,
});

describe('worktreesForList', () => {
  it('returns nothing when worktrees are absent', () => {
    expect(worktreesForList(project(undefined))).toEqual([]);
  });

  it('hides the list when only the primary worktree exists', () => {
    expect(worktreesForList(project([worktree('main', true)]))).toEqual([]);
  });

  it('returns every worktree when more than one exists', () => {
    const list = [worktree('main', true), worktree('feature', false)];
    expect(worktreesForList(project(list))).toEqual(list);
  });
});
