export default function TermsPage() {
  return (
    <div className="mobile-container">
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-xl font-bold text-foreground">用户协议</h1>
      </div>

      <div className="flex-1 px-4 py-4 overflow-y-auto text-sm text-muted-foreground space-y-4">
        <section>
          <h2 className="font-medium text-foreground mb-2">1. 服务条款</h2>
          <p>欢迎使用匿名情绪缓冲带。本服务旨在为用户提供一个安全、私密的情绪倾诉空间。</p>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">2. 使用规则</h2>
          <ul className="list-disc pl-4 space-y-1">
            <li>用户须年满 18 周岁</li>
            <li>请勿发布违法、违规内容</li>
            <li>请勿进行商业推广或导流</li>
            <li>尊重其他用户，文明交流</li>
          </ul>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">3. 免责声明</h2>
          <p>本平台提供的 AI 回复仅供参考，不构成任何医疗建议。如需专业帮助，请咨询相关专业人士。</p>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">4. 隐私保护</h2>
          <p>我们重视用户隐私，详细内容请参阅《隐私政策》。</p>
        </section>

        <section>
          <h2 className="font-medium text-foreground mb-2">5. 服务变更</h2>
          <p>我们保留随时修改或终止服务的权利。</p>
        </section>

        <p className="pt-4 text-xs">最后更新：2024年1月</p>
      </div>
    </div>
  );
}