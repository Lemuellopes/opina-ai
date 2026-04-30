import AsyncStorage from '@react-native-async-storage/async-storage';
import { Comment } from '../types';

const COMMENTS_KEY = '@opinaai:comments';
const NICKNAME_KEY = '@opinaai:nickname';

export async function saveNickname(nickname: string): Promise<void> {
  await AsyncStorage.setItem(NICKNAME_KEY, nickname);
}

export async function getNickname(): Promise<string | null> {
  return AsyncStorage.getItem(NICKNAME_KEY);
}

export async function clearNickname(): Promise<void> {
  await AsyncStorage.removeItem(NICKNAME_KEY);
}

export async function getComments(): Promise<Comment[]> {
  const raw = await AsyncStorage.getItem(COMMENTS_KEY);
  return raw ? (JSON.parse(raw) as Comment[]) : [];
}

export async function saveComments(comments: Comment[]): Promise<void> {
  await AsyncStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}
