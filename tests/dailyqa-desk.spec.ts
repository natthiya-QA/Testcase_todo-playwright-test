import { test, expect } from '@playwright/test';
import { DailyQaDeskPage } from './pages/DailyQaDeskPage';

test.describe('DailyQA Desk E2E (TypeScript)', () => {
  test.beforeEach(async ({ page }) => {
    const desk = new DailyQaDeskPage(page);
    await desk.goto();
    await desk.resetDemo();
  });

  test('โหลดข้อมูลตัวอย่างและแสดง KPI Dashboard ได้ถูกต้อง', async ({ page }) => {
    const desk = new DailyQaDeskPage(page);
    await desk.loadSampleData();

    await expect(desk.kpiTotal).toHaveText('3');
    await expect(desk.kpiTodo).toHaveText('1');
    await expect(desk.kpiProgress).toHaveText('1');
    await expect(desk.kpiDone).toHaveText('1');
  });

  test('เพิ่มงานภาษาไทย ย้ายสถานะ และคงอยู่หลัง reload', async ({ page }) => {
    const desk = new DailyQaDeskPage(page);
    const title = 'ตรวจหน้า CMS หลังอัปเดตธีม';

    await desk.addTask({
      title,
      note: 'เช็กการแสดงผลภาษาไทยและปุ่มบันทึก',
      status: 'todo',
      priority: 'high',
      tag: 'Smoke',
    });

    await expect(desk.taskCardByTitle(title)).toBeVisible();
    await expect(desk.kpiTodo).toHaveText('1');

    await desk.moveTaskNext(title);
    await expect(desk.kpiProgress).toHaveText('1');
    await expect(desk.kpiTodo).toHaveText('0');

    await page.reload();
    await expect(desk.taskCardByTitle(title)).toBeVisible();
    await expect(desk.kpiProgress).toHaveText('1');
  });

  test('ค้นหาและกรองตามความสำคัญ รวมถึงลบรายการได้', async ({ page }) => {
    const desk = new DailyQaDeskPage(page);

    await desk.addTask({
      title: 'เทสต์ฟอร์มสมัครสมาชิก',
      priority: 'high',
      tag: 'Auth',
    });
    await desk.addTask({
      title: 'จัดระเบียบโน้ตสรุปหนังสือ',
      priority: 'low',
      tag: 'Note',
    });

    await desk.filterPriority.selectOption('high');
    await expect(desk.taskCardByTitle('เทสต์ฟอร์มสมัครสมาชิก')).toBeVisible();
    await expect(desk.taskCardByTitle('จัดระเบียบโน้ตสรุปหนังสือ')).toHaveCount(0);

    await desk.filterPriority.selectOption('all');
    await desk.searchInput.fill('โน้ตสรุป');
    await expect(desk.taskCardByTitle('จัดระเบียบโน้ตสรุปหนังสือ')).toBeVisible();

    await desk.searchInput.fill('');
    await desk.deleteTask('จัดระเบียบโน้ตสรุปหนังสือ');
    await expect(desk.kpiTotal).toHaveText('1');
  });
});
