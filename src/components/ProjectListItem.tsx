import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ProjectRow } from '@/components/ProjectRow';
import { WorktreeSubRow } from '@/components/WorktreeSubRow';
import { useGitStore } from '@/components/git/gitStore';
import { worktreesForList } from '@/components/projectWorktrees';
import type { Project, Worktree } from '@/transport';

type Props = {
  project: Project;
};

export function ProjectListItem({ project }: Props) {
  const router = useRouter();
  const selectWorktree = useGitStore((s) => s.selectWorktree);
  const worktrees = worktreesForList(project);

  const open = () => router.push({ pathname: '/projects/[id]', params: { id: project.id } });

  const openWorktree = async (worktree: Worktree) => {
    try {
      await selectWorktree(project.id, worktree.id);
    } finally {
      open();
    }
  };

  return (
    <View style={styles.group}>
      <ProjectRow project={project} onPress={open} />
      {worktrees.map((worktree) => (
        <WorktreeSubRow key={worktree.id} worktree={worktree} onPress={() => openWorktree(worktree)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 2 },
});
