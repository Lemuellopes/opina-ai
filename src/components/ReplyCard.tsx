import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { Reply } from '../types';
import { timeAgo, getInitials, getAvatarColor } from '../utils/helpers';

interface Props {
  reply: Reply;
  currentNickname: string;
}

export default function ReplyCard({ reply, currentNickname }: Props) {
  const isOwn = reply.nickname === currentNickname;

  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: getAvatarColor(reply.nickname) }]}>
            <Text style={styles.avatarText}>{getInitials(reply.nickname)}</Text>
          </View>
          <Text style={styles.nickname}>{reply.nickname}</Text>
          {isOwn && <Text style={styles.youBadge}>você</Text>}
          <Text style={styles.time}>{timeAgo(reply.timestamp)}</Text>
        </View>
        <Text style={styles.text}>{reply.text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 8,
  },
  line: {
    width: 2,
    backgroundColor: colors.border,
    borderRadius: 1,
    marginRight: 10,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 6,
  },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },
  nickname: {
    color: colors.accentLight,
    fontSize: 12,
    fontWeight: '600',
  },
  youBadge: {
    fontSize: 10,
    color: colors.accentGlow,
    backgroundColor: `${colors.accent}33`,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    fontWeight: '600',
    overflow: 'hidden',
  },
  time: {
    fontSize: 11,
    color: colors.textMuted,
    marginLeft: 'auto',
  },
  text: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
});
