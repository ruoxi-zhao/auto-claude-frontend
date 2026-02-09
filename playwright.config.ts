import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for yanshi-frontend E2E tests
 *
 * E2E测试配置：遵循 auto-test-generator skill 规范
 * - 测试前端用户旅程（不测试后端API）
 * - Network-First模式：拦截API响应 → 执行操作 → 等待 → 断言DOM
 * - 优先级：[P0]关键路径, [P1]核心功能
 */
export default defineConfig({
  // 测试文件目录
  testDir: './tests/e2e',

  // 完全并行执行
  fullyParallel: true,

  // CI环境配置
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // 报表配置
  reporter: 'html',

  // 全局测试配置
  use: {
    // 基础URL（需要先启动Vite开发服务器）
    baseURL: 'http://localhost:5173',

    // 跟踪模式：首次失败时录制
    // trace: 'on-first-retry',

    // 截图：始终拍摄（包括成功和失败）
    screenshot: 'on',
    video: 'on', // 自动录屏
    trace: 'on', // 保留追踪日志
  },

  // 项目配置 - 使用Firefox
  projects: [
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Web服务器配置（自动启动开发服务器）
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 120000,
  },

  // 测试超时
  timeout: 30000,

  // 期望超时
  expect: {
    timeout: 5000,
  },
});
