"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const DRAFT_KEY = "emotion-buffer-draft";
const DRAFT_CHANGE_EVENT = "emotion-buffer-draft-change";

interface Draft {
  content: string;
  scene: string | null;
  preference: string | null;
  savedAt: number;
}

function readDraft(): Draft | null {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (!saved) return null;

    const parsed = JSON.parse(saved) as Draft;
    if (Date.now() - parsed.savedAt < 7 * 24 * 60 * 60 * 1000) {
      return parsed;
    }

    localStorage.removeItem(DRAFT_KEY);
    return null;
  } catch (e) {
    console.error("加载草稿失败:", e);
    return null;
  }
}

function emitDraftChange(): void {
  window.dispatchEvent(new Event(DRAFT_CHANGE_EVENT));
}

function subscribeToDraft(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(DRAFT_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DRAFT_CHANGE_EVENT, callback);
  };
}

export function useDraft() {
  const draft = useSyncExternalStore(subscribeToDraft, readDraft, () => null);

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
      emitDraftChange();
    } catch (e) {
      console.error("保存草稿失败:", e);
    }
  }, []);

  // 清除草稿
  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_KEY);
      emitDraftChange();
    } catch (e) {
      console.error("清除草稿失败:", e);
    }
  }, []);

  return { draft, saveDraft, clearDraft };
}

// 自动保存 hook
export function useAutoSave(content: string, scene: string | null, preference: string | null, enabled: boolean = true) {
  const { saveDraft } = useDraft();

  useEffect(() => {
    if (!enabled || !content.trim()) return;

    const timer = setTimeout(() => {
      saveDraft(content, scene, preference);
    }, 1000); // 1 秒无操作后自动保存

    return () => clearTimeout(timer);
  }, [content, scene, preference, enabled, saveDraft]);
}
