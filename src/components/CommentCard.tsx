import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, Animated, LayoutAnimation,
  Platform, UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { Comment, VoteType } from '../types';
import { timeAgo, getInitials, getAvatarColor } from '../utils/helpers';
import ReplyCard from './ReplyCard';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

interface Props {
  comment: Comment;
  currentNickname: string;
  onVote: (id: string, type: VoteType) => void;
  onReply: (commentId: string, text: string) => void;
}

export default function CommentCard({ comment, currentNickname, onVote, onReply }: Props) {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const isOwn      = comment.nickname === currentNickname;
  const hasLiked   = comment.likedBy.includes(currentNickname);
  const hasDisliked = comment.dislikedBy.includes(currentNickname);

  function pulse() {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 120, useNativeDriver: true }),
    ]).start();
  }

  function handleVote(type: VoteType) {
    pulse();
    onVote(comment.id, type);
  }

  async function handleSendReply() {
    if (!replyText.trim() || sending) return;
    setSending(true);
    await onReply(comment.id, replyText.trim());
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setReplyText('');
    setShowReply(false);
    setSending(false);
  }

  function toggleReply() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowReply((v) => !v);
  }

  return (
    <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: getAvatarColor(comment.nickname) }]}>
          <Text style={styles.avatarText}>{getInitials(comment.nickname)}</Text>
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.nickname}>{comment.nickname}</Text>
            {isOwn && <Text style={styles.youBadge}>você</Text>}
          </View>
          <Text style={styles.time}>{timeAgo(comment.timestamp)}</Text>
        </View>
      </View>

      {/* Body */}
      <Text style={styles.body}>{comment.text}</Text>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => handleVote('like')}
          style={[styles.voteBtn, hasLiked && styles.voteBtnBlue]}
          activeOpacity={0.7}
        >
          <Ionicons
            name={hasLiked ? 'thumbs-up' : 'thumbs-up-outline'}
            size={16}
            color={hasLiked ? colors.like : colors.textSecondary}
          />
          <Text style={[styles.voteCount, hasLiked && styles.countBlue]}>
            {comment.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleVote('dislike')}
          style={[styles.voteBtn, hasDisliked && styles.voteBtnRed]}
          activeOpacity={0.7}
        >
          <Ionicons
            name={hasDisliked ? 'thumbs-down' : 'thumbs-down-outline'}
            size={16}
            color={hasDisliked ? colors.dislike : colors.textSecondary}
          />
          <Text style={[styles.voteCount, hasDisliked && styles.countRed]}>
            {comment.dislikes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleReply} style={styles.replyBtn} activeOpacity={0.7}>
          <Text style={styles.replyBtnText}>
            💬 Responder{comment.replies.length > 0 ? ` (${comment.replies.length})` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Reply box */}
      {showReply && (
        <View style={styles.replyBox}>
          <TextInput
            style={styles.replyInput}
            value={replyText}
            onChangeText={setReplyText}
            placeholder="Digite sua resposta..."
            placeholderTextColor={colors.textMuted}
            multiline
            maxLength={300}
          />
          <View style={styles.replyActions}>
            <TouchableOpacity onPress={() => setShowReply(false)} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSendReply}
              style={[styles.sendBtn, !replyText.trim() && styles.sendBtnDisabled]}
              disabled={!replyText.trim() || sending}
            >
              <Text style={styles.sendText}>Enviar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Replies */}
      {comment.replies.map((reply) => (
        <ReplyCard key={reply.id} reply={reply} currentNickname={currentNickname} />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  headerInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  nickname: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  youBadge: {
    fontSize: 11,
    color: colors.accentGlow,
    backgroundColor: `${colors.accent}30`,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    fontWeight: '600',
    overflow: 'hidden',
  },
  time: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  body: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  voteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCardAlt,
  },
  voteBtnBlue: {
    borderColor: colors.like,
    backgroundColor: `${colors.like}18`,
  },
  voteBtnRed: {
    borderColor: colors.dislike,
    backgroundColor: `${colors.dislike}18`,
  },
  voteCount: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  countBlue: { color: colors.like },
  countRed: { color: colors.dislike },
  replyBtn: {
    marginLeft: 'auto',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  replyBtnText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  replyBox: {
    marginTop: 12,
    backgroundColor: colors.bgInput,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  replyInput: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
    minHeight: 56,
    paddingVertical: 4,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  sendBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.accent,
  },
  sendBtnDisabled: { opacity: 0.4 },
  sendText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
