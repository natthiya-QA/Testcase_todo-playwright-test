import { defineConfig, devices } from '@playwright/test';
import path from 'path';

// สลับโหมดได้จาก ENV: TARGET=local (ค่าเริ่มต้น) | file | pages
const target = process.env.TARGET || 'local';

// ลิงก์ GitHub Pages ของ DailyQA Desk (แก้ให้ตรงกับ URL จริงใน Settings > Pages)
const pagesUrl =
  process.env.PAGES_URL ||
  'https://natthiya-qa.github.io/Testcase_todo-playwright-test/app/index.html';

// เปิดไฟล์ index.html ในเครื่องตรง ๆ (โหมด file://)
const localFileUrl =
  'file://' + path.resolve(__dirname, 'app/index.html').replace(/\\/g, '/');

// รันผ่าน local HTTP server (แนะนำสำหรับซ้อม/live coding และ localStorage)
const localPort = Number(process.env.PORT || 4173);
const localServerUrl = `http://127.0.0.1:${localPort}/app/index.html`;

const baseURL =
  process.env.BASE_URL ||
  (target === 'pages'
    ? pagesUrl
    : target === 'file'
      ? localFileUrl
      : localServerUrl);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer:
    target === 'local' && !process.env.BASE_URL
      ? {
          command: `npx serve . -p ${localPort} --no-clipboard`,
          url: `http://127.0.0.1:${localPort}`,
          reuseExistingServer: !process.env.CI,
          timeout: 30_000,
        }
      : undefined,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
