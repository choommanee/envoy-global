# The Envoy Global

**The Envoy Global** (Module Slug: `envoy-global`) เป็นแพลตฟอร์มสื่อข่าวการทูตที่มุ่งเน้นกลุ่มเป้าหมายคือกงสุลกิตติมศักดิ์ (Honorary Consuls) และเครือข่ายทางการทูตทั่วโลก กระจายเนื้อหาผ่าน Social Media (Reels, Instagram, YouTube, Facebook)

Brand color: `#1e3a8a` (Blue)

---

## 🌟 ฟีเจอร์หลัก (Core Features)

### 1. ฝั่งผู้ใช้งาน (Frontend Platform)
*   **Diplomatic News Portal:** เว็บไซต์อ่านข่าว บทความ และบทสัมภาษณ์บุคคลสำคัญในวงการทูต
*   **Media Gallery:** แกลเลอรีรวบรวมวิดีโอและสื่อแบบ Short-form
*   **Newsletter Subscription:** ระบบสมัครรับข่าวสารพิเศษสำหรับเครือข่ายทูต

### 2. ฝั่งระบบหลังบ้าน (Backend & AI)
*   **AI Content Pipeline:** บูรณาการเครื่องมือ AI (เช่น OpusClip) ในการนำวิดีโอสัมภาษณ์ยาวๆ มาตัดเป็น Short-form อัตโนมัติ
*   **CMS for Editorial Team:** ระบบสำหรับบรรณาธิการเขียนข่าว จัดการตารางเผยแพร่สื่อ
*   **Audience Sharing API:** ระบบ API ส่งต่อฐานข้อมูลผู้ติดตามที่มีศักยภาพไปยังโปรเจกต์ **The 2 Colours of Sound**

---

## 📅 แผนการพัฒนาโปรเจกต์ (Project Plan)
แบ่งเป็น 4 Phase (ประมาณ 1.5 - 2 เดือนต่อวงจร):

### Phase 1: Core Portal & Setup
**เป้าหมาย:** สร้างแพลตฟอร์มข่าวสารพื้นฐาน
*   เซ็ตอัพฐานข้อมูลบทความ ข่าว และวิดีโอ (PostgreSQL)
*   พัฒนาระบบ Backend CMS (FastAPI) และ UI ฝั่ง Frontend (Next.js)

### Phase 2: AI Video Transformation
**เป้าหมาย:** ระบบผลิตคอนเทนต์อัตโนมัติ
*   เชื่อมต่อ OpusClip AI หรือเขียน Python Script จัดการการตัดต่อวิดีโอแบบอัตโนมัติ (Auto-generate shorts)

### Phase 3: Distribution & Monetization
**เป้าหมาย:** ระบบแชร์เนื้อหาและโฆษณา
*   สร้างระบบจัดตารางโพสต์ Social Media อัตโนมัติ
*   พัฒนาระบบแสดงโฆษณา (Ad Placements) และ Sponsored Posts ภายในเว็บไซต์

### Phase 4: Synergy Pipeline
**เป้าหมาย:** เชื่อมต่อกับ Ecosystem
*   ทำระบบแชร์ฐานข้อมูล (Audience Data) ส่งให้โปรเจกต์งานอีเวนต์ (Unit 2)
*   สร้าง Dashboard ติดตามยอดผู้เข้าชมและค่า RPM (รายได้จากโฆษณา)

---

## 🤖 วิธีการใช้งานร่วมกับ Antigravity (สำหรับ Non-Developer)

โปรเจกต์นี้รองรับการพัฒนาต่อยอดด้วย **Antigravity (AI Coding Assistant)**:

### ตัวอย่างการสั่งงานตาม Phase
> "ช่วยเริ่มทำ **Phase 1** สร้างระบบ CMS ของ The Envoy Global บน FastAPI ให้รองรับการใส่ชื่อบทความ เนื้อหาข่าว และลิงก์วิดีโอ YouTube"

> "ฝั่ง Frontend รบกวนช่วยออกแบบหน้าเว็บแสดงข่าว (News Portal) ให้ใช้โทนสีน้ำเงินเข้มและมีความน่าเชื่อถือเหมาะกับวงการทูตให้หน่อย"

### การตรวจสอบและแก้ปัญหา
> "ช่วยรันเว็บด้วย `docker compose up --build` เพื่อให้ฉันทดสอบหน้าข่าวหน่อย"
> "เจอ Error ขึ้นตอนบันทึกข่าวใหม่ในหน้า Dashboard ช่วยหาวิธีแก้ปัญหาและแก้โค้ดให้ที"
> "เสร็จแล้วรบกวน Commit โค้ดทั้งหมดและ Push ขึ้นไปที่ GitHub เลย"

---

## 💻 การติดตั้งและรันในเครื่อง (Local Dev)
ใช้ Docker Compose ในการรัน Frontend และ Backend พร้อมกัน

```bash
cp .env.example .env
docker compose up --build
```
- Frontend: http://localhost:3000
- Backend:  http://localhost:8000/health
