"use client";

import { useState } from "react";
import { Sparkles, Send, ChevronDown } from "lucide-react";
import { useDraft, useAutoSave } from "@/lib/hooks/useDraft";

// 场景标签
const sceneTags = [
  { id: "work", label: "工作" },
  { id: "relationship", label: "感情" },
  { id: "life", label: "生活" },
  { id: "other", label: "其他" },
];

// 回应偏好
const replyPreferences = [
  { id: "comfort", label: "安慰为主", desc: "给我温暖和理解" },
  { id: "advice", label: "建议为主", desc: "给我一些建议" },
  { id: "company", label: "陪伴即可", desc: "只要陪着我就好" },
];

// 快捷模板
const templates = [
  "今天最难受的一件事是……",
  "我最怕别人说我……",
  "我不想听建议，我只想被理解",
  "我现在卡在一个决定里",
];

export default function PostPage() {
  const [contentValue, setContentValue] = useState<string | undefined>();
  const [sceneValue, setSceneValue] = useState<string | null | undefined>();
  const [preferenceValue, setPreferenceValue] = useState<string | null | undefined>();
  const [showTemplates, setShowTemplates] = useState(false);

  const { draft, clearDraft } = useDraft();

  const content = contentValue ?? draft?.content ?? "";
  const selectedScene = sceneValue !== undefined ? sceneValue : draft?.scene ?? null;
  const selectedPreference = preferenceValue !== undefined ? preferenceValue : draft?.preference ?? null;

  // 自动保存草稿
  useAutoSave(content, selectedScene, selectedPreference, content.length > 0);

  const handleTemplateClick = (template: string) => {
    if (content) {
      if (confirm("是否替换当前内容？")) {
        setContentValue(template);
      }
    } else {
      setContentValue(template);
    }
    setShowTemplates(false);
  };

  const handleSubmit = () => {
    if (!content.trim() || content.length < 1 || content.length > 1000) return;

    // TODO: 提交逻辑 - 调用 Server Action
    console.log("提交:", { content, selectedScene, selectedPreference });

    // 提交成功后清除草稿
    clearDraft();

    // 跳转到 AI 回复页
    window.location.href = "/reply/new";
  };

  const charCount = content.length;
  const canSubmit = content.trim().length >= 1 && content.length <= 1000;

  return (
    <div className="mobile-container">
      {/* 顶部标题 */}
      <div className="px-4 pt-6 pb-2">
        <h1 className="text-xl font-bold text-foreground">说点什么吧</h1>
        <p className="text-sm text-muted-foreground mt-1">
          这里很安全，没人会知道你是谁
        </p>
      </div>

      <div className="flex-1 px-4 py-4 space-y-5 overflow-y-auto">
        {/* 大输入框 */}
        <div className="relative">
          <textarea
            placeholder="在这里说出你的心事……"
            value={content}
            onChange={(e) => setContentValue(e.target.value.slice(0, 1000))}
            className="textarea-base min-h-[200px] py-3 text-base"
          />
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
            {charCount}/1000
          </div>
        </div>

        {/* 快捷模板 */}
        <div className="relative">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>使用模板</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showTemplates ? "rotate-180" : ""}`} />
          </button>

          {showTemplates && (
            <div className="absolute z-10 left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg p-2 space-y-1">
              {templates.map((template) => (
                <button
                  key={template}
                  onClick={() => handleTemplateClick(template)}
                  className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  {template}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 场景标签 */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">发生了什么？</label>
          <div className="flex flex-wrap gap-2">
            {sceneTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setSceneValue(selectedScene === tag.id ? null : tag.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedScene === tag.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* 回应偏好 */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">你希望怎么回应？</label>
          <div className="space-y-2">
            {replyPreferences.map((pref) => (
              <button
                key={pref.id}
                onClick={() => setPreferenceValue(selectedPreference === pref.id ? null : pref.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  selectedPreference === pref.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-muted-foreground"
                }`}
              >
                <div className="font-medium text-foreground">{pref.label}</div>
                <div className="text-sm text-muted-foreground">{pref.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 草稿提示 */}
        {content.length > 0 && (
          <div className="text-xs text-muted-foreground bg-muted/50 rounded-md px-3 py-2 flex items-center justify-between">
            <span>✓ 内容已自动保存</span>
            <button
              onClick={() => {
                clearDraft();
                setContentValue("");
                setSceneValue(null);
                setPreferenceValue(null);
              }}
              className="text-primary hover:underline"
            >
              清除
            </button>
          </div>
        )}
      </div>

      {/* 底部提交按钮 */}
      <div className="px-4 pb-6 pt-2 border-t border-border">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="btn-primary w-full h-12"
        >
          <Send className="w-4 h-4 mr-2" />
          倾诉
        </button>
      </div>
    </div>
  );
}
