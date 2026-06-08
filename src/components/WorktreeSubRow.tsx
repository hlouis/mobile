import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTokens } from '@/theme';
import type { Worktree } from '@/transport';

type Props = {
  worktree: Worktree;
  onPress: () => void;
};

export function WorktreeSubRow({ worktree, onPress }: Props) {
  const tokens = useTokens();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, { opacity: pressed ? 0.6 : 1 }]}>
      <Ionicons
        name={worktree.isPrimary ? 'star' : 'git-branch-outline'}
        size={16}
        color={worktree.isPrimary ? tokens.accent.primary : tokens.text.muted}
      />
      <View style={styles.body}>
        <Text style={[styles.title, { color: tokens.text.primary }]} numberOfLines={1}>
          {worktree.branch || worktree.name}
        </Text>
        <Text style={[styles.path, { color: tokens.text.muted }]} numberOfLines={1}>
          {worktree.path}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={tokens.text.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingLeft: 28,
    paddingRight: 10,
  },
  body: { flex: 1, gap: 1 },
  title: { fontSize: 14, fontWeight: '500' },
  path: { fontSize: 12 },
});
