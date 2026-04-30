import React, { useRef, memo } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Animated, ActivityIndicator, Platform,
} from 'react-native';
import colors from '../constants/colors';
import { getInitials, getAvatarColor } from '../utils/helpers';

interface PostBoxProps {
  nickname: string;
  text: string;
  onChangeText: (text: string) => void;
  onPublish: () => void;
  publishing: boolean;
  successAnim: Animated.Value;
}

const MAX_CHARS = 500;

const PostBox = memo(function PostBox({
  nickname,
  text,
  onChangeText,
  onPublish,
  publishing,
  successAnim,
}: PostBoxProps) {
  const textInputRef = useRef<TextInput>(null);

  return (
    <View>
      {/* Post box */}
      <View style={styles.postBox}>
        <View style={styles.postBoxHeader}>
          <View style={[styles.postAvatar, { backgroundColor: getAvatarColor(nickname) }]}>
            <Text style={styles.postAvatarText}>{getInitials(nickname)}</Text>
          </View>
          <Text style={styles.postBoxLabel}>
            O que você acha, <Text style={styles.postBoxNick}>@{nickname}</Text>?
          </Text>
        </View>

        <TextInput
          ref={textInputRef}
          style={styles.postInput}
          value={text}
          onChangeText={onChangeText}
          placeholder="Deixe sua sugestão ou comentário..."
          placeholderTextColor={colors.textMuted}
          multiline
          maxLength={MAX_CHARS}
        />

        <View style={styles.postFooter}>
          <Text style={[styles.charCount, text.length > MAX_CHARS * 0.85 && styles.charCountWarn]}>
            {text.length}/{MAX_CHARS}
          </Text>
          <TouchableOpacity
            onPress={onPublish}
            style={[styles.publishBtn, (!text.trim() || publishing) && styles.publishBtnDisabled]}
            disabled={!text.trim() || publishing}
            activeOpacity={0.8}
          >
            {publishing
              ? <ActivityIndicator size="small" color="#fff" />
              : <Text style={styles.publishBtnText}>Publicar ✦</Text>
            }
          </TouchableOpacity>
        </View>
      </View>

      {/* Success banner */}
      <Animated.View style={[
        styles.successBanner,
        {
          opacity: successAnim,
          transform: [{
            translateY: successAnim.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }),
          }],
        },
      ]}>
        <Text style={styles.successText}>✓ Sugestão publicada!</Text>
      </Animated.View>
    </View>
  );
});

export default PostBox;

const styles = StyleSheet.create({
  postBox: {
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  postBoxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  postAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postAvatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  postBoxLabel: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  postBoxNick: {
    color: colors.accentLight,
    fontWeight: '700',
  },
  postInput: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
    minHeight: 80,
    textAlignVertical: 'top',
    backgroundColor: colors.bgInput,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  charCount: {
    color: colors.textMuted,
    fontSize: 12,
  },
  charCountWarn: { color: '#FF8F00' },
  publishBtn: {
    backgroundColor: colors.accent,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  publishBtnDisabled: { opacity: 0.5 },
  publishBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  successBanner: {
    backgroundColor: colors.accent,
    marginHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  successText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
