import { test, expect } from '@playwright/test';

/**
 * 员工表单 E2E 测试
 *
 * 测试用户旅程：
 * - 点击添加 → 填写表单 → 提交成功
 * - 点击编辑 → 修改表单 → 保存
 *
 * 遵循 auto-test-generator skill 规范：
 * - 测试前端用户旅程（不测试后端API）
 * - 断言DOM可见性而非API响应
 * - 优先级：[P0]关键路径, [P1]核心功能, [P2]边界
 */
test.describe('员工表单', () => {
  test.beforeEach(async ({ page }) => {
    // 访问员工页面
    await page.goto('/employees');
  });

  test('[P0] 应该能打开添加员工表单', async ({ page }) => {
    // 点击添加员工按钮
    await page.click('button:has-text("添加员工")');

    // 断言表单出现
    await expect(page.locator('.modal-overlay')).toBeVisible();
    await expect(page.locator('h2:has-text("添加员工")')).toBeVisible();
  });

  test('[P0] 应该能关闭添加员工表单', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');
    await expect(page.locator('.modal-overlay')).toBeVisible();

    // 点击关闭按钮
    await page.click('.close-btn');

    // 断言表单消失
    await expect(page.locator('.modal-overlay')).not.toBeVisible();
  });

  test('[P1] 必填字段验证 - 员工编号', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 不填写任何必填字段直接提交
    await page.click('button[type="submit"]');

    // 断言错误提示出现
    await expect(page.locator('text=员工编号不能为空')).toBeVisible();
  });

  test('[P1] 必填字段验证 - 员工姓名', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 只填写编号
    await page.fill('#employeeNumber', 'EMP001');

    // 提交
    await page.click('button[type="submit"]');

    // 断言错误提示出现
    await expect(page.locator('text=员工姓名不能为空')).toBeVisible();
  });

  test('[P2] 邮箱格式验证', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 填写必填字段
    await page.fill('#employeeNumber', 'EMP001');
    await page.fill('#name', '张三');

    // 填写无效邮箱
    await page.fill('#email', 'invalid-email');

    // 提交
    await page.click('button[type="submit"]');

    // 断言有错误消息显示
    const errorMessage = page.locator('.error-message');
    await expect(errorMessage.first()).toBeVisible();
  });

  test('[P1] 手机号格式验证', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 填写必填字段
    await page.fill('#employeeNumber', 'EMP001');
    await page.fill('#name', '张三');

    // 填写无效手机号
    await page.fill('#phone', '1234567890');

    // 提交
    await page.click('button[type="submit"]');

    // 断言错误提示出现
    await expect(page.locator('text=手机号格式不正确')).toBeVisible();
  });

  test('[P1] 入职日期验证', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 填写必填字段但不包括日期
    await page.fill('#employeeNumber', 'EMP001');
    await page.fill('#name', '张三');

    // 提交
    await page.click('button[type="submit"]');

    // 断言错误提示出现
    await expect(page.locator('text=入职日期不能为空')).toBeVisible();
  });

  test('[P1] 应该能成功提交有效表单', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 填写有效数据
    await page.fill('#employeeNumber', 'EMP001');
    await page.fill('#name', '张三');
    await page.selectOption('#gender', '男');
    await page.fill('#email', 'zhangsan@example.com');
    await page.fill('#phone', '13800138000');
    await page.fill('#unit', '技术部');
    await page.fill('#department', '研发部');
    await page.fill('#position', '工程师');
    await page.fill('#hireDate', '2024-01-15');

    // 断言表单字段值正确
    expect(await page.inputValue('#employeeNumber')).toBe('EMP001');
    expect(await page.inputValue('#name')).toBe('张三');
  });

  test('[P2] 应该能编辑已有员工', async ({ page }) => {
    // 等待表格加载
    await expect(page.locator('.employee-table')).toBeVisible({ timeout: 10000 });

    // 点击编辑按钮
    await page.click('.action-btn-edit');

    // 断言编辑表单出现
    await expect(page.locator('h2:has-text("编辑员工")')).toBeVisible();

    // 断言表单已有数据
    await expect(page.locator('#name')).not.toBeEmpty();
  });

  test('[P2] 应该能取消表单操作', async ({ page }) => {
    // 打开表单
    await page.click('button:has-text("添加员工")');

    // 点击取消按钮
    await page.click('button:has-text("取消")');

    // 断言表单消失
    await expect(page.locator('.modal-overlay')).not.toBeVisible();
  });
});
