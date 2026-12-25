# DailyQA Desk — Playwright Automation Project

โปรเจกต์นี้พัฒนาต่อยอดจากชุดฝึกเดิม (`Testcase_todo-playwright-test`) 
โดยสร้างเว็บจดงานและโน้ตประจำวันส่วนตัวชื่อ **DailyQA Desk** (ธีมขาว–น้ำตาล–ดำ รองรับภาษาไทย, KPI Dashboard, `localStorage` และ `data-testid`) 
เพื่อใช้ทำ Automated Testing ด้วย Playwright และเตรียมพร้อมสำหรับ Live Coding

> **Note:** เว็บหลักของ repo นี้คือ **DailyQA Desk** ที่สร้างขึ้นเองในโฟลเดอร์ `app/`
> ส่วนเว็บเดโมสาธารณะเดิม ([To-Do List](https://abhigyank.github.io/To-Do-List/)) เป็นของบุคคลอื่นและใช้เป็นจุดอ้างอิงย้อนหลังเท่านั้น (ไม่ได้เป็นเจ้าของหรือดูแลโดย repository นี้)

## โครงสร้างหลัก
- `app/index.html` — เว็บแอป DailyQA Desk (Dashboard, บอร์ดงาน, ปุ่ม Load Sample Data / Reset Demo / Export-Import JSON)
- `tests/` — โครงสร้าง Page Object Model (POM) และสเปกทดสอบ Playwright
- `playwright.config.ts` — รองรับการสลับ `TARGET=file | local | pages` และ `BASE_URL`

## รายละเอียดการตั้งค่า (How to set up device)

- **1. ติดตั้ง Node.js**: ตรวจสอบว่าเครื่องของคุณติดตั้ง Node.js แล้ว (แนะนำเวอร์ชัน 18 ขึ้นไป)
- **2. Clone Repository**:
```bash
git clone [https://github.com/natthiya-QA/Testcase_todo-playwright-test.git](https://github.com/natthiya-QA/Testcase_todo-playwright-test.git)
cd Testcase_todo-playwright-test

1. ติดตั้ง Dependencies:
npm install

2. ติดตั้ง Browser สำหรับ Playwright:
npx playwright install

3. รันเทสต์ทั้งหมดและดูผลบนเบราว์เซอร์ (Headed mode):
TARGET=local npx playwright test --headed

4. ดูรายงานผลการทดสอบ (HTML Report):
npx playwright show-report
