import { test, expect } from '@playwright/test';

/**
 * 导航功能 E2E 测试
 *
 * 测试用户旅程：点击菜单 → 切换页面
 *
 * 遵循 auto-test-generator skill 规范：
 * - 测试前端用户旅程（不测试后端API）
 * - 断言DOM可见性而非API响应
 * - 优先级：[P0]关键路径, [P1]核心功能
 */
test.describe('导航功能', () => {
  test.beforeEach(async ({ page }) => {
    // 访问首页
    await page.goto('/');
  });

  test('[P0] 应该显示菜单导航', async ({ page }) => {
    // 断言菜单可见
    await expect(page.locator('.main-layout')).toBeVisible();

    // 断言菜单项存在（使用nav-item类）
    await expect(page.locator('.nav-item:has-text("首页")')).toBeVisible();
    await expect(page.locator('.nav-item:has-text("员工管理")')).toBeVisible();
    await expect(page.locator('.nav-item:has-text("系统设置")')).toBeVisible();
  });

  test('[P0] 应该能跳转到员工管理页面', async ({ page }) => {
    // 点击员工管理菜单
    await page.click('.nav-item:has-text("员工管理")');

    // 等待DOM更新
    await expect(page.locator('h1:has-text("员工管理")')).toBeVisible();

    // 断言URL变化
    await expect(page).toHaveURL(/\/employees/);
  });

  test('[P0] 应该能跳转到系统设置页面', async ({ page }) => {
    // 点击系统设置菜单
    await page.click('.nav-item:has-text("系统设置")');

    // 等待DOM更新
    await expect(page.locator('h1:has-text("系统设置")')).toBeVisible();

    // 断言URL变化
    await expect(page).toHaveURL(/\/settings/);
  });

  test('[P1] 应该能返回首页', async ({ page }) => {
    // 先跳转到员工页面
    await page.click('.nav-item:has-text("员工管理")');
    await expect(page).toHaveURL(/\/employees/);

    // 点击首页菜单返回
    await page.click('.nav-item:has-text("首页")');

    // 断言URL变化
    await expect(page).toHaveURL('/');
  });

  test('[P1] 页面切换应该正确显示内容', async ({ page }) => {
    // 首页内容
    await expect(page.locator('text=欢迎使用')).toBeVisible();

    // 切换到员工管理
    await page.click('.nav-item:has-text("员工管理")');
    await expect(page.locator('h1:has-text("员工管理")')).toBeVisible();

    // 切换到系统设置
    await page.click('.nav-item:has-text("系统设置")');
    await expect(page.locator('h1:has-text("系统设置")')).toBeVisible();
  });
});
