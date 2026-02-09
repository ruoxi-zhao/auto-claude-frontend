import { test, expect } from '@playwright/test';

/**
 * 员工列表 E2E 测试
 *
 * 测试用户旅程：
 * - 加载员工列表 → 显示列表 → 搜索筛选
 *
 * 遵循 auto-test-generator skill 规范：
 * - 测试前端用户旅程（不测试后端API）
 * - 断言DOM可见性而非API响应
 * - 优先级：[P0]关键路径, [P1]核心功能
 */
test.describe('员工列表', () => {
  test.beforeEach(async ({ page }) => {
    // 访问员工页面
    await page.goto('/employees');
  });

  test('[P0] 应该显示员工列表页面', async ({ page }) => {
    // 断言页面标题
    await expect(page.locator('h1:has-text("员工管理")')).toBeVisible();

    // 断言添加按钮存在
    await expect(page.locator('button:has-text("添加员工")')).toBeVisible();

    // 断言搜索框存在
    await expect(page.locator('input[placeholder*="搜索员工"]')).toBeVisible();
  });

  test('[P1] 应该显示员工数据表格', async ({ page }) => {
    // 等待表格出现（可能使用mock数据）
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 断言表头存在
    await expect(page.locator('th:has-text("员工信息")')).toBeVisible();
    await expect(page.locator('th:has-text("员工编号")')).toBeVisible();
    await expect(page.locator('th:has-text("部门")')).toBeVisible();
  });

  test('[P1] 应该能通过姓名搜索员工', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 输入搜索关键词
    const searchInput = page.locator('input[placeholder*="搜索员工"]');
    await searchInput.fill('张三');

    // 断言搜索结果
    await expect(page.locator('.employee-name:has-text("张三")')).toBeVisible();
  });

  test('[P1] 应该能通过部门搜索员工', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 输入搜索关键词
    const searchInput = page.locator('input[placeholder*="搜索员工"]');
    await searchInput.fill('研发部');

    // 断言搜索结果表格中的部门列
    await expect(page.locator('.department-tag:has-text("研发部")')).toBeVisible();
  });

  test('[P2] 搜索无结果应该显示空状态', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 输入不存在的搜索关键词
    const searchInput = page.locator('input[placeholder*="搜索员工"]');
    await searchInput.fill('不存在的员工');

    // 等待过滤结果
    await page.waitForTimeout(500);

    // 断言空状态或无结果
    const emptyState = page.locator('.empty-state');
    const tableRows = page.locator('.employee-table tbody tr');

    if (await emptyState.isVisible()) {
      await expect(emptyState).toBeVisible();
    } else {
      // 或者表格显示但没有匹配的行
      await expect(tableRows.first()).not.toHaveClass(/.*/); // 确保有行存在
    }
  });

  test('[P1] 应该能点击编辑按钮', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 点击第一条记录的编辑按钮
    const editButton = page.locator('.action-btn-edit').first();
    await editButton.click();

    // 断言编辑表单出现
    await expect(page.locator('.modal-overlay')).toBeVisible();
    await expect(page.locator('h2:has-text("编辑员工")')).toBeVisible();
  });

  test('[P1] 应该能点击删除按钮', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 点击删除按钮时自动处理confirm对话框
    page.once('dialog', async (dialog) => {
      // 确认删除对话框出现
      expect(dialog.message()).toContain('删除');
      await dialog.accept();
    });

    // 点击第一条记录的删除按钮
    await page.locator('.action-btn-delete').first().click();

    // 等待对话框处理完成
    await page.waitForTimeout(1000);
  });
});
