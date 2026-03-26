"use client";

import { useState, useEffect, useCallback } from "react";

const DRAFT_KEY = "emotion-buffer-draft";

interface Draft {
  content: string;
  scene: string | null;
  preference: string | null;
  savedAt: number;
}

export function useDraft() {
  const [draft, setDraft] = useState<Draft | null>(null);

  // 加载草稿
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Draft;
        // 草稿保留 7 天
        if (Date.now() - parsed.savedAt < 7 * 24 * 60 * 60 * 1000) {
          setDraft(parsed);
        } else {
          localStorage.removeItem(DRAFT_KEY);
        }
      }
    } catch (e) {
      console.error("加载草稿失败:", e);
    }
  }, []);

  // 保存草稿
  const saveDraft = useCallback((content: string, scene: string | null, preference: string | null) => {
    try {
      const draft: Draft = {
        content,
        scene,
        preference,
        savedAt: Date.now(),
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      setDraft(draft);
    } catch (e) {
      console.error("保存草稿失败:", e);
    }
  }, []);

  // 清除草稿
  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_KEY);
      setDraft(null);
    } catch (e) {
      console.error("清除草稿失败:", e);
    }
  }, []);

  return { draft, saveDraft, clearDraft };
}

// 自动保存 hook
export function useAutoSave(content: string, scene: string | null, preference: string | null, enabled: boolean = true) {
  const { saveDraft, clearDraft } = useDraft();

  useEffect(() => {
    if (!enabled || !content.trim()) return;

    const timer = setTimeout(() => {
      saveDraft(content, scene, preference);
    }, 1000); // 1 秒无操作后自动保存

    return () => clearTimeout(timer);
  }, [content, scene, preference, enabled, saveDraft]);
}