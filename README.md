# 🚀 API Simulate

**API Simulate** คือเครื่องมือระดับมืออาชีพสำหรับนักพัฒนา (Developer Tool) ที่ช่วยให้คุณสามารถจำลอง REST API Endpoints ได้อย่างรวดเร็วและง่ายดาย พร้อมระบบ Dashboard ที่สวยงามและฟีเจอร์ครบครันสำหรับการทำ Frontend Prototyping

---

## ✨ Key Features

*   **⚡ Instant Mocking**: สร้าง API Mockup ได้ทันทีผ่าน Dashboard โดยไม่ต้องเขียนโค้ด Backend
*   **🎨 Premium Glassmorphism UI**: ดีไซน์ทันสมัย สวยงาม ด้วยสไตล์ Glassmorphism และฟอนต์ **Kanit**
*   **🌗 Multi-Theme Support**: รองรับทั้ง Light และ Dark Mode ที่ถูกปรับแต่งมาให้อ่านง่ายและดูพรีเมียม
*   **🌐 Bi-lingual**: รองรับการใช้งานทั้งภาษาไทย (TH) และภาษาอังกฤษ (EN)
*   **🧪 In-Dashboard Testing**: มีตัวทดสอบ API ในตัว (API Tester) พร้อมแสดงผลสถานะ, เวลาที่ใช้ และ JSON Response แบบเน้นความชัดเจน
*   **⏳ Network Simulation**: สามารถจำลองค่าสารหน่วงเวลา (Delay) เพื่อทดสอบ Loading State ของแอปพลิเคชัน
*   **📱 Fully Responsive**: ใช้งานได้สมบูรณ์แบบบนทุกอุปกรณ์ ไม่ว่าจะเป็นมือถือ แท็บเล็ต หรือคอมพิวเตอร์

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
*   **Database**: SQLite with [LibSQL](https://turso.tech/libsql)
*   **ORM**: [Prisma 7](https://www.prisma.io/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucidereact.com/)
*   **Runtime**: [Bun](https://bun.sh/) (Recommended)

---

## 🚀 Getting Started

### 1. ติดตั้ง Dependencies
ใช้ Bun เพื่อประสิทธิภาพสูงสุด:
```bash
bun install
```

### 2. ตั้งค่าฐานข้อมูล (Prisma)
สร้างไฟล์ฐานข้อมูล SQLite และ Generate Client:
```bash
bun prisma db push
```

### 3. (Optional) Seed ข้อมูลตัวอย่าง
หากต้องการลองใช้งานข้อมูลจำลองเริ่มต้น:
```bash
bun prisma db seed
```

### 4. รันระบบสำหรับการพัฒนา
```bash
bun dev
```
จากนั้นเปิดไปที่ [http://localhost:3000](http://localhost:3000)

---

## 📖 การใช้งาน (Usage)

### การสร้าง Endpoint
ไปที่เมนู **"สร้าง Endpoint ใหม่"** แล้วกำหนด:
*   **Friendly Name**: ชื่อเรียกสำหรับโปรเจกต์ของคุณ
*   **Path**: เส้นทางที่ต้องการ (เช่น `/v1/users`)
*   **Method**: GET, POST, PUT, DELETE, PATCH
*   **Response Body**: ข้อมูล JSON ที่ต้องการส่งกลับ

### การเรียกใช้งาน API
Endpoint ทั้งหมดจะถูกสร้างภายใต้ Prefix `/api/mock`
*   ตัวอย่าง: หากคุณตั้ง path เป็น `/v1/user`
*   URL สำหรับใช้งานจริงจะเป็น: `http://localhost:3000/api/mock/v1/user`

---

## 📄 License
Project นี้สร้างขึ้นเพื่อวัตถุประสงค์ในการเป็นเครื่องมือเสริมสำหรับการพัฒนาซอฟต์แวร์ภายในเครื่อง (Local Development)

---
**Developed with ❤️ by THXNXKXT**
