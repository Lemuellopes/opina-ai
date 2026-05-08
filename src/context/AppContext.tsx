import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Comment, VoteType } from '../types';
import { getComments, saveComments } from '../utils/storage';
import { generateId } from '../utils/helpers';

interface AppContextData {
  nickname: string;
  setNickname: (n: string) => void;
  comments: Comment[];
  loadComments: () => Promise<void>;
  publishComment: (text: string) => Promise<void>;
  voteComment: (id: string, type: VoteType) => Promise<void>;
  replyToComment: (commentId: string, text: string) => Promise<void>;
}

const AppContext = createContext<AppContextData>({} as AppContextData);

export function AppProvider({ children }: { children: ReactNode }) {
  const [nickname, setNickname] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);

  async function loadComments(): Promise<void> {
    const data = await getComments();
    setComments(data);
  }

  async function publishComment(text: string): Promise<void> {
    const newComment: Comment = {
      id: generateId(),
      nickname,
      text,
      timestamp: new Date().toISOString(),
      likes: 0,
      dislikes: 0,
      likedBy: [],
      dislikedBy: [],
      replies: [],
    };

    setComments((prev) => {
      const updated = [newComment, ...prev];
      saveComments(updated);
      return updated;
    });
  }

  async function voteComment(commentId: string, type: VoteType): Promise<void> {
    setComments((prev) => {
      const updated = prev.map((c) => {
        if (c.id !== commentId) return c;

        const hasLiked = c.likedBy.includes(nickname);
        const hasDisliked = c.dislikedBy.includes(nickname);

        if (type === 'like') {
          if (hasLiked) {
            return {
              ...c,
              likes: c.likes - 1,
              likedBy: c.likedBy.filter((n) => n !== nickname),
            };
          }
          return {
            ...c,
            likes: c.likes + 1,
            likedBy: [...c.likedBy, nickname],
            dislikes: hasDisliked ? c.dislikes - 1 : c.dislikes,
            dislikedBy: hasDisliked
              ? c.dislikedBy.filter((n) => n !== nickname)
              : c.dislikedBy,
          };
        }

        if (hasDisliked) {
          return {
            ...c,
            dislikes: c.dislikes - 1,
            dislikedBy: c.dislikedBy.filter((n) => n !== nickname),
          };
        }

        return {
          ...c,
          dislikes: c.dislikes + 1,
          dislikedBy: [...c.dislikedBy, nickname],
          likes: hasLiked ? c.likes - 1 : c.likes,
          likedBy: hasLiked
            ? c.likedBy.filter((n) => n !== nickname)
            : c.likedBy,
        };
      });

      saveComments(updated);
      return updated;
    });
  }

  async function replyToComment(commentId: string, text: string): Promise<void> {
    setComments((prev) => {
      const updated = prev.map((c) => {
        if (c.id !== commentId) return c;
        return {
          ...c,
          replies: [
            ...c.replies,
            {
              id: generateId(),
              nickname,
              text,
              timestamp: new Date().toISOString(),
            },
          ],
        };
      });

      saveComments(updated);
      return updated;
    });
  }

  return (
    <AppContext.Provider
      value={{
        nickname,
        setNickname,
        comments,
        loadComments,
        publishComment,
        voteComment,
        replyToComment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextData {
  return useContext(AppContext);
}