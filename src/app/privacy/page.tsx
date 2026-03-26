export default function PrivacyPage() {
  return (
    <div className="mobile-container">
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-xl font-bold text-foreground">隐私政策</h1>
      </div>

      <div className="flex-1 px-4 py-4 overflow-y-auto text-sm text-muted-foreground space-y-4">
        <section>
          <h2 className="font-medium text-foreground mb-2">1. 信息收集</h2>
          <p>我们收集以下信息：</p>
          <ul className="list-disc pl-4 space-y-1 mt-2">
            <li>手机号码（用于账号创建和验证）</li>
            <li>发布的内容（用于 AI 回复生成）</li>
            <li>使用行为数据（用于改进服务）</li>
          </ul>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">2. 信息使用</h2>
          <ul className="list-disc pl-4 space-y-1">
            <li>提供情绪陪伴服务</li>
            <li>生成 AI 个性化回复</li>
            <li>处理用户反馈和举报</li>
            <li>遵守法律义务</li>
          </ul>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">3. 信息保护</h2>
          <p>我们采用行业标准的安全措施保护您的个人信息，包括加密存储、访问控制等。</p>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">4. 信息共享</h2>
          <p>除以下情况外，我们不会与第三方分享您的个人信息：</p>
          <ul className="list-disc pl-4 space-y-1 mt-2">
            <li>经您同意</li>
            <li>法律要求</li>
            <li>保护我们或他人的权利</li>
          </ul>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">5. 您的权利</h2>
          <p>您可以随时查看、修改或删除您的个人信息。</p>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">6. 儿童隐私</h2>
          <p>本服务仅面向 18 周岁以上用户，我们不会故意收集儿童信息。</p>
        </section>

        <p className="pt-4 text-xs">最后更新：2024年1月</p>
      </div>
    </div>
  );
}