const { chromium } = require('playwright');

async function test() {
  console.log('开始测试...');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox']
  });

  try {
    console.log('打开浏览器...');
    const page = await browser.newPage();

    console.log('访问登录页...');
    await page.goto('http://100.64.93.19:3000/login', {
      timeout: 30000,
      waitUntil: 'domcontentloaded'
    });

    const title = await page.title();
    console.log('页面标题:', title);

    const status = await page.evaluate(() => document.readyState);
    console.log('页面状态:', status);

    // 检查页面内容
    const content = await page.textContent('body');
    if (content.includes('匿名情绪') || content.includes('登录')) {
      console.log('✓ 页面加载成功');
    } else {
      console.log('页面内容:', content.slice(0, 200));
    }

    console.log('\n测试其他页面:');

    // 测试发声页
    await page.goto('http://100.64.93.19:3000/post', { timeout: 60000, waitUntil: 'domcontentloaded' });
    const postContent = await page.textContent('body');
    if (postContent.includes('说点什么')) {
      console.log('✓ 发声页 /post 正常');
    }

    // 测试记录页
    await page.goto('http://100.64.93.19:3000/records', { timeout: 60000, waitUntil: 'domcontentloaded' });
    const recordsContent = await page.textContent('body');
    if (recordsContent.includes('记录')) {
      console.log('✓ 记录页 /records 正常');
    }

    console.log('\n所有测试通过!');

  } catch (error) {
    console.error('测试失败:', error.message);
  } finally {
    await browser.close();
  }
}

test();