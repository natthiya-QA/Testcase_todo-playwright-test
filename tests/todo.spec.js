const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('To-Do List Automation Testing', () => {
  let todoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  // --- POSITIVE CASES ---
  test('TC-01: Positive - สามารถเพิ่มรายการด้วยตัวอักษรปกติและตัวเลขได้', async () => {
    const task = '#tc01-ทดสอบ add item'; // ข้อมูลจากภาพหน้าจอ
    await todoPage.addItem(task);
    await todoPage.todoTasksTab.click();
    await expect(todoPage.todoListItems).toContainText(task);
  });

  test('TC-02: Positive - สามารถกดลบรายการในหน้า TO-DO TASKS ได้', async () => {
    const task = 'รายการที่จะลบ';
    await todoPage.addItem(task);

    // เพิ่มซ้ำอีกอันเพื่อทดสอบว่าฟังก์ชัน .first() ใน POM ทำงานได้โดยไม่ติด Strict Mode
    //await todoPage.addItem(task); 

    await todoPage.deleteTaskInTodo(task); 

    // เช็คว่ารายการนั้นต้องไม่มีอยู่ในหน้าจอ (หรือลดจำนวนลง)
    //await expect(todoPage.todoListItems).not.toContainText(task);

    // แก้จาก todoListItems เป็น todoContainer
    // เพราะถ้าลบจนหมด li จะหายไป แต่ #todo ยังอยู่
    await expect(todoPage.todoContainer).not.toContainText(task);
    
    });

  test('TC-03: Positive - กดลบรายการในหน้า COMPLETED ได้', async () => {
    const task = 'test delete in completed'; 
    await todoPage.addItem(task);
  
    // ขั้นตอนย้ายไป Completed
    await todoPage.todoTasksTab.click();
    await todoPage.todoListItems.filter({ hasText: task }).first().locator('label').click();
  
    // ขั้นตอนการลบในหน้า Completed
    await todoPage.deleteCompletedTask(task);
  
    // ตรวจสอบที่ Container หลักว่าคำนี้หายไปแล้ว
    await expect(todoPage.completedContainer).not.toContainText(task);
  });

  // --- NEGATIVE CASES ---
  test('TC-04: Negative - ไม่ควรเพิ่มรายการได้หากไม่กรอกข้อความ (Empty Input)', async () => {
    await todoPage.todoTasksTab.click();
    const beforeCount = await todoPage.todoListItems.count();
    
    await todoPage.addItem(''); // ส่งค่าว่าง
    
    await todoPage.todoTasksTab.click();
    const afterCount = await todoPage.todoListItems.count();
    
    // จำนวนรายการต้องเท่าเดิม
    expect(afterCount).toBe(beforeCount);
  });

  test('TC-05: Negative - ตรวจสอบการจัดการอักขระพิเศษ (Special Characters)', async () => {
    const specialTask = '%%%()+aa...';
    await todoPage.addItem(specialTask);
    await todoPage.todoTasksTab.click();
    
    // ระบบควรแสดงผลอักขระพิเศษได้ถูกต้องตามภาพ
    await expect(todoPage.todoListItems).toContainText(specialTask);
  });

});