export interface Reply {
  id: string;
  nickname: string;
  text: string;
  timestamp: string;
}

export interface Comment {
  id: string;
  nickname: string;
  text: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  likedBy: string[];
  dislikedBy: string[];
  replies: Reply[];
}

export type FilterType = 'recent' | 'top' | 'oldest';

export type VoteType = 'like' | 'dislike';

export type RootStackParamList = {
  Entry: undefined;
  Dashboard: undefined;
};
