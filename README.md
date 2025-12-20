# To-Do List Automation Project (Playwright POM)
โปรเจกต์นี้เป็นการทำ Automated Testing สำหรับเว็บไซต์ [To-Do List](https://abhigyank.github.io/To-Do-List/) 
โดยใช้โครงสร้าง **Page Object Model (POM)** เพื่อความยั่งยืนและง่ายต่อการบำรุงรักษา

## รายละเอียดการตั้งค่า (How to set up device)
เพื่อให้สามารถรันโปรเจกต์นี้ได้ กรุณาทำตามขั้นตอนดังนี้:

1. **ติดตั้ง Node.js**: ตรวจสอบว่าเครื่องของคุณติดตั้ง Node.js แล้ว (แนะนำเวอร์ชัน 18 ขึ้นไป)
2. **Clone Repository**:
   ```
   git clone [https://github.com/natthiya-QA/Testcase_todo-playwright-test.git](https://github.com/natthiya-QA/Testcase_todo-playwright-test.git)
   cd pre-test
3. **ติดตั้ง Dependencies**:
   ```
   npm install

4. **ติดตั้ง Browser สำหรับ Playwright**:
   ```
   npx playwright install

5. **รันเทสทั้งหมดและดูผลบนเบราว์เซอร์ (Headed mode)**:
   ```
   npx playwright test --headed

6. **ดูรายงานผลการทดสอบ (HTML Report)**:
   ```
   npx playwright show-report

7. **รายการ Test Cases ที่ออกแบบไว้**
   ```
   TC-01: เพิ่มรายการใหม่และตรวจสอบความถูกต้อง (Positive)
   TC-02: ลบรายการในหน้า TO-DO TASKS (Positive)
   TC-03: ย้ายรายการและลบในหน้า COMPLETED (Positive)
   TC-04: ตรวจสอบกรณีไม่กรอกข้อมูล (Negative)
   TC-05: ตรวจสอบการจัดการอักขระพิเศษ (Negative)


