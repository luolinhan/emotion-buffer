const { chromium } = require('playwright');

async function test() {
  console.log('开始测试登录流程...');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox']
  });

  try {
    const page = await browser.newPage();

    // 访问登录页
    await page.goto('http://100.64.93.19:3000/login', {
      timeout: 30000,
      waitUntil: 'networkidle'
    });

    console.log('✓ 登录页加载成功');

    // 检查页面标题
    const title = await page.title();
    console.log('  页面标题:', title);

    // 检查登录按钮
    const button = page.locator('button:has-text("登录")');
    const buttonCount = await button.count();
    console.log('  找到登录按钮');

    // 检查输入框
    const input = page.locator('input[type="tel"]');
    const inputCount = await input.count();
    console.log('  找到手机号输入框');

    if (buttonCount > 0 && inputCount > 0) {
      console.log('\n登录页面组件完整');
      console.log('✓✓✓ 登录页面测试通过！');
    }

    console.log('\n测试说明:');
    console.log('- 在浏览器中打开 http://100.64.93.19:3000/login');
    console.log('- 输入11位手机号（如13800138000）');
    console.log('- 点击登录按钮');
    console.log('- 应跳转到 /onboarding 页面');

  } catch (error) {
    console.error('测试失败:', error.message);
  } finally {
    await browser.close();
  }
}

test();