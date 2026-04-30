import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  StyleSheet, StatusBar, Alert, Animated,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import colors from '../constants/colors';
import { RootStackParamList, FilterType, Comment } from '../types';
import { useApp } from '../context/AppContext';
import { clearNickname } from '../utils/storage';
import CommentCard from '../components/CommentCard';
import FilterTabs from '../components/FilterTabs';
import PostBox from '../components/PostBox';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen({ navigation }: Props) {
  const { nickname, setNickname, comments, loadComments, publishComment, voteComment, replyToComment } = useApp();

  const [text, setText]           = useState('');
  const [filter, setFilter]       = useState<FilterType>('recent');
  const [publishing, setPublishing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadComments();
  }, []);

  async function handleRefresh() {
    setRefreshing(true);
    await loadComments();
    setRefreshing(false);
  }

  async function handlePublish() {
    if (!text.trim() || publishing) return;
    setPublishing(true);
    await publishComment(text.trim());
    setText('');
    setPublishing(false);

    Animated.sequence([
      Animated.timing(successAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(successAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  }

  function handleLogout() {
    Alert.alert('Sair', 'Deseja sair e trocar de nickname?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive',
        onPress: async () => {
          await clearNickname();
          setNickname('');
          navigation.replace('Entry');
        },
      },
    ]);
  }

  const sortedComments = useMemo((): Comment[] => {
    const copy = [...comments];
    if (filter === 'recent') return copy.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    if (filter === 'oldest') return copy.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    return copy.sort((a, b) => (b.likes - b.dislikes) - (a.likes - a.dislikes));
  }, [comments, filter]);

  const renderHeader = useCallback(() => {
    return (
      <View>
        <PostBox
          nickname={nickname}
          text={text}
          onChangeText={setText}
          onPublish={handlePublish}
          publishing={publishing}
          successAnim={successAnim}
        />

        {/* Feed header */}
        <View style={styles.feedHeader}>
          <Text style={styles.feedTitle}>Feed da Turma</Text>
          <Text style={styles.feedCount}>{comments.length} posts</Text>
        </View>

        <FilterTabs active={filter} onChange={setFilter} />
      </View>
    );
  }, [nickname, text, publishing, comments.length, filter]);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.bgPrimary} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.topLeft}>
          <View style={styles.topLogo}>
            <Text style={styles.topLogoText}>💬</Text>
          </View>
          <Text style={styles.topTitle}>Opina-Aí</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Feed */}
      <FlatList
        data={sortedComments}
        keyExtractor={(item) => item.id}
        scrollsToTop={false}
        renderItem={({ item }) => (
          <CommentCard
            comment={item}
            currentNickname={nickname}
            onVote={voteComment}
            onReply={replyToComment}
          />
        )}
ListHeaderComponent={
  <View>
    <PostBox
      nickname={nickname}
      text={text}
      onChangeText={setText}
      onPublish={handlePublish}
      publishing={publishing}
      successAnim={successAnim}
    />

    <View style={styles.feedHeader}>
      <Text style={styles.feedTitle}>Feed da Turma</Text>
      <Text style={styles.feedCount}>{comments.length} posts</Text>
    </View>

    <FilterTabs active={filter} onChange={setFilter} />
  </View>
}        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🗨️</Text>
            <Text style={styles.emptyText}>Nenhum comentário ainda.</Text>
            <Text style={styles.emptySubtext}>Seja o primeiro a compartilhar sua opinião!</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 54 : 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topLogo: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topLogoText: { fontSize: 16 },
  topTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  logoutBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 16,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 4,
  },
  feedTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  feedCount: {
    color: colors.textMuted,
    fontSize: 12,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySubtext: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
});
