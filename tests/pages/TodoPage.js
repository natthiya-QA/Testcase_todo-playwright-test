class TodoPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://abhigyank.github.io/To-Do-List/';
    
    this.completedTab = page.locator('a[href="#completed"]'); 
    this.todoTasksTab = page.locator('a[href="#todo"]');
    this.addItemTab = page.locator('a[href="#add-item"]');

    this.inputField = page.locator('#new-task');
    this.addButton = page.locator('button.mdl-button--fab');

    //this.todoListItems = page.locator('#todo li');
    
    // ประกาศ Container หลักของรายการที่เสร็จแล้ว
    //this.completedContainer = page.locator('#completed-tasks');
    //this.completedListItems = page.locator('#completed-tasks li');
    // ตัวแม่ที่คลุมรายการ (Container) - ใช้สำหรับตรวจคำตอบตอนลบจนหมด

    this.todoContainer = page.locator('#todo'); 
    this.completedContainer = page.locator('#completed-tasks');
    
    // ตัวลูก (รายการย่อย) - ใช้สำหรับนับหรือคลิกปุ่มภายใน
    this.todoListItems = page.locator('#todo li');
    this.completedListItems = page.locator('#completed-tasks li');
  }
  

  async goto() {
    await this.page.goto(this.url);
  }

  async addItem(taskName) {
    await this.addItemTab.click();
    await this.inputField.fill(taskName);
    await this.addButton.click();
  }

  async deleteTaskInTodo(taskName) {
    await this.todoTasksTab.click();
    // เพิ่ม .first() เพื่อเลือกรายการแรกที่เจอ ป้องกัน Error ปุ่มซ้ำ
    const taskRow = this.todoListItems.filter({ hasText: taskName }).first();
    await taskRow.locator('button:has-text("DELETE")').click();
  }

  async deleteCompletedTask(taskName) {
    await this.completedTab.click();
    // เพิ่ม .first() ด้วย
    const taskRow = this.completedListItems.filter({ hasText: taskName }).first();
    await taskRow.locator('button:has-text("DELETE")').click();
  }
}

module.exports = { TodoPage };