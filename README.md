# my-first-pr

A small practice repository for learning the pull request workflow.

## How it works

1. Make a change on a new branch.
2. Open a pull request.
3. Review and merge it.

This repo exists only for practice.


## จดเงิน — แอพจดรายรับรายจ่าย (โฟลเดอร์ `docs/`)

เว็บแอพสำหรับ iPhone ใช้งานเหมือนแอพปกติหลังกด "เพิ่มไปยังหน้าจอโฮม" ใน Safari

- **ดึงสลิปจากแกลเลอรี่**: เลือกสลิปหลายใบจากอัลบั้ม แอพอ่านยอดเงิน วันเวลา และชื่อผู้รับให้เองในเครื่อง (ไม่ส่งรูปไปที่ไหน) สลิปที่บันทึกแล้วจะถูกเตือนว่าซ้ำ
- **จดเอง**: สำหรับเงินสด หรือใส่รายรับ เช่น เงินเดือน
- **หักยอดอัตโนมัติ**: คงเหลือเดือนนี้ = รายรับ − รายจ่าย และบอกว่าใช้ได้อีกวันละเท่าไหร่
- **สรุปรายเดือน**: ใช้ไปกับหมวดไหน จ่ายอะไรมากที่สุด เทียบเดือนก่อน
- ข้อมูลเก็บในเครื่องเท่านั้น สำรองเป็นไฟล์ได้จากปุ่มตั้งค่า

ไฟล์ทั้งหมดเป็นไฟล์ static ไม่ต้อง build เปิดผ่าน HTTPS ที่ไหนก็ได้ (เช่น GitHub Pages จากโฟลเดอร์ `docs/`)
ทดลองในเครื่อง: `cd docs && python3 -m http.server 8000`

ใช้ [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0), [jsQR](https://github.com/cozmo/jsQR) (Apache-2.0) และฟอนต์ IBM Plex Sans Thai (SIL OFL)
