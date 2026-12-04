/* อ่านสลิปโอนเงิน: OCR (Tesseract) + QR (jsQR) + แยกยอดเงิน/วันที่/ผู้รับ
   ฟังก์ชัน parseSlipText แยกออกมาให้ทดสอบได้โดยไม่ต้องใช้เบราว์เซอร์ */
(function (root) {
  'use strict';

  // OCR มักอ่านจุดเป็นสระ/วรรณยุกต์ หรือหายไป (เช่น "พ.ุย." "พุย") จึงยอมให้มีอะไรก็ได้ที่ไม่ใช่พยัญชนะคั่นได้ 0-3 ตัว
  var GAP = '[^\\d\\u0E01-\\u0E2E\\n]{0,3}';
  var TH_MONTHS = [
    // [ลำดับเดือน (0-11), ตัวต้น, ตัวท้าย] ตัวที่มีสระนำต้องเช็คก่อน กัน "มี.ค." ไปชน "ม.ค."
    [2, 'มี', 'ค'], [3, 'เม', 'ย'], [5, 'มิ', 'ย'],
    [0, 'ม', 'ค'], [1, 'ก', 'พ'], [4, 'พ', 'ค'], [6, 'ก', 'ค'],
    [7, 'ส', 'ค'], [8, 'ก', 'ย'], [9, 'ต', 'ค'], [10, 'พ', 'ย'], [11, 'ธ', 'ค']
  ];
  var EN_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  function normalize(text) {
    return String(text || '')
      .replace(/\r/g, '')
      .replace(/\u0E4D\u0E32/g, '\u0E33')   // "ํา" (นิคหิต+สระอา) → "ำ"
      // OCR ภาษาไทยมักเว้นวรรคระหว่างตัวอักษร: ต่อกลับ
      .replace(/([฀-๿])[ \t]+(?=[฀-๿])/g, '$1')
      .replace(/[ \t]+/g, ' ');
  }

  function toNumber(intPart, dec) {
    return parseFloat(intPart.replace(/[,\s]/g, '') + '.' + dec);
  }

  function findAmounts(line) {
    var re = /(\d{1,3}(?:[,]\d{3})+|\d+)[.](\d{2})(?!\d)/g;
    var out = [], m;
    while ((m = re.exec(line))) out.push(toNumber(m[1], m[2]));
    return out;
  }

  function parseAmount(lines) {
    // 1) บรรทัดที่มีคำว่า "จำนวน" หรือ "Amount" หรือบรรทัดถัดไป
    for (var i = 0; i < lines.length; i++) {
      if (/จำนวน|ยอดเงิน|amount/i.test(lines[i]) && !/ค่าธรรมเนียม|fee/i.test(lines[i])) {
        var cands = findAmounts(lines[i]).concat(lines[i + 1] ? findAmounts(lines[i + 1]) : []);
        for (var j = 0; j < cands.length; j++) if (cands[j] > 0) return cands[j];
      }
    }
    // 2) ไม่เจอคำบอก: เอาตัวเลขทศนิยม 2 ตำแหน่งที่มากที่สุด (ไม่นับบรรทัดค่าธรรมเนียม/ยอดคงเหลือ)
    var best = 0;
    lines.forEach(function (l) {
      if (/ค่าธรรมเนียม|fee|คงเหลือ|balance/i.test(l)) return;
      findAmounts(l).forEach(function (a) { if (a > best && a < 10000000) best = a; });
    });
    return best || null;
  }

  function fullYear(y) {
    y = parseInt(y, 10);
    if (y < 100) y += 2500;           // 69 → 2569
    if (y > 2400) y -= 543;           // พ.ศ. → ค.ศ.
    return y;
  }

  function parseDate(text) {
    var t = text, m, month = -1, day, year, idx = -1;
    for (var k = 0; k < TH_MONTHS.length && month < 0; k++) {
      var re = new RegExp('(\\d{1,2})\\s*' + TH_MONTHS[k][1] + GAP + TH_MONTHS[k][2] + '[^\\d\\n]{0,3}(\\d{2,4})');
      m = re.exec(t);
      if (m) { month = TH_MONTHS[k][0]; day = +m[1]; year = fullYear(m[2]); idx = m.index; }
    }
    if (month < 0) {
      m = /(\d{1,2})\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s*(\d{2,4})/i.exec(t);
      if (m) { month = EN_MONTHS.indexOf(m[2].toLowerCase()); day = +m[1]; year = fullYear(m[3]); idx = m.index; }
    }
    if (month < 0) {
      m = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(t);
      if (m) { day = +m[1]; month = +m[2] - 1; year = fullYear(m[3]); idx = m.index; }
    }
    if (month < 0 || day < 1 || day > 31 || year < 2000 || year > 2100) return null;
    var hh = 12, mm = 0;
    var tm = /(\d{1,2})[:.](\d{2})(?!\d)/g, tmatch, after = t.slice(idx);
    while ((tmatch = tm.exec(after))) {
      var h = +tmatch[1], mi = +tmatch[2];
      // ข้ามตัวเลขที่เป็นยอดเงิน เช่น 60.00 ที่อยู่ไกลจากวันที่
      if (h < 24 && mi < 60 && tmatch.index < 40) { hh = h; mm = mi; break; }
    }
    return new Date(year, month, day, hh, mm);
  }

  var PAYEE_KEY = /(ไปยัง|ไปที่|โอนให้|ผู้รับเงิน|ผู้รับ|ถึง|^to\b|^to:)/i;

  function cleanName(s) {
    return s
      .replace(PAYEE_KEY, '')
      .replace(/[xX*\d]{1,4}[-\s]?[xX*\d]{1,4}[-\s]?[xX*\d-]{2,}/g, '') // เลขบัญชีที่ปิดบางส่วน
      .replace(/\b\d{6,}\b/g, '')
      .replace(/^[\s:：\-–>]+|[\s:：\-–]+$/g, '')
      .replace(/\s+\S$/, '')   // ตัวอักษรเดี่ยวท้ายชื่อที่ OCR อ่านเพี้ยน
      .trim()
      .slice(0, 40);
  }

  function parsePayee(lines) {
    for (var i = 0; i < lines.length; i++) {
      if (PAYEE_KEY.test(lines[i].trim())) {
        var rest = cleanName(lines[i]);
        if (rest.length >= 3) return rest;
        for (var j = i + 1; j < Math.min(lines.length, i + 3); j++) {
          var n = cleanName(lines[j]);
          if (n.length >= 2 && !/^(ธนาคาร|บัญชี)$/.test(n)) return n;
        }
      }
    }
    return '';
  }

  function parseSlipText(raw) {
    var text = normalize(raw);
    var lines = text.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    var isIncome = /(รับเงิน|เงินเข้า|ได้รับเงิน|received)/i.test(text) && !/โอนเงินสำเร็จ|ชำระเงินสำเร็จ/.test(text);
    return {
      amount: parseAmount(lines),
      date: parseDate(text),
      payee: parsePayee(lines),
      type: isIncome ? 'in' : 'out',
      text: text
    };
  }

  // ---------- ส่วนที่ใช้ในเบราว์เซอร์ ----------
  var workerP = null, progressCb = null;

  function abs(p) { return new URL(p, root.location.href).href; }

  function getWorker() {
    if (!workerP) {
      workerP = root.Tesseract.createWorker(['tha', 'eng'], 1, {
        workerPath: abs('vendor/tesseract/worker.min.js'),
        corePath: abs('vendor/tesseract/core'),
        langPath: abs('vendor/tesseract/lang'),
        logger: function (m) { if (progressCb) progressCb(m); }
      }).catch(function (e) { workerP = null; throw e; });
    }
    return workerP;
  }

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { resolve({ img: img, url: url }); };
      img.onerror = function () { reject(new Error('เปิดรูปไม่ได้')); };
      img.src = url;
    });
  }

  function readQR(img) {
    if (!root.jsQR) return null;
    // สแกนที่ความกว้างไม่เกิน 800px ให้เร็วพอบนมือถือ
    var scale = Math.min(1, 800 / img.naturalWidth);
    var w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    try {
      var r = root.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
      return r ? r.data : null;
    } catch (e) { return null; }
  }

  function ocrCanvas(img) {
    var scale = Math.min(1, 1400 / img.naturalWidth);
    var c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  // ตัวเลขยอดเงินบนสลิปมักตัวใหญ่มาก OCR รอบแรกอ่านพลาดได้: อ่านซ้ำเฉพาะแถบใต้คำว่า "จำนวนเงิน" แบบตัวเลขล้วน
  async function reReadAmount(worker, canvas, data) {
    var lines = data.lines || [];
    var hit = null;
    for (var i = 0; i < lines.length; i++) {
      if (/จำนวน|ยอดเงิน|amount/i.test(normalize(lines[i].text))) { hit = lines[i]; break; }
    }
    if (!hit) return null;
    var lh = Math.max(16, hit.bbox.y1 - hit.bbox.y0);
    var top = Math.max(0, hit.bbox.y1);
    var h = Math.min(canvas.height - top, Math.round(lh * 5));
    if (h < 10) return null;
    try {
      await worker.setParameters({ tessedit_char_whitelist: '0123456789.,', tessedit_pageseg_mode: '6' });
      // ลองหลายขนาด: ตัวเลขใหญ่เกินไป OCR จะอ่านไม่ออก ต้องย่อลงก่อน
      var scales = [0.35, 0.5, 0.25, 1];
      for (var i = 0; i < scales.length; i++) {
        var c = document.createElement('canvas');
        c.width = Math.round(canvas.width * scales[i]);
        c.height = Math.max(8, Math.round(h * scales[i]));
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(canvas, 0, top, canvas.width, h, 0, 0, c.width, c.height);
        var r = await worker.recognize(c);
        var nums = findAmounts(r.data.text.replace(/\s+/g, ' ')).filter(function (n) { return n > 0; });
        if (nums.length) return nums[0];
      }
      return null;
    } catch (e) {
      return null;
    } finally {
      await worker.setParameters({ tessedit_char_whitelist: '', tessedit_pageseg_mode: '3' }).catch(function () {});
    }
  }

  async function readSlip(file, onProgress) {
    var loaded = await loadImage(file);
    var qr = readQR(loaded.img);
    progressCb = onProgress || null;
    var worker = await getWorker();
    var canvas = ocrCanvas(loaded.img);
    var res = await worker.recognize(canvas);
    progressCb = null;
    var parsed = parseSlipText(res.data.text);
    if (!parsed.amount) parsed.amount = await reReadAmount(worker, canvas, res.data);
    parsed.qr = qr;
    parsed.imageUrl = loaded.url;
    return parsed;
  }

  var api = { parseSlipText: parseSlipText, readSlip: readSlip, warmUp: getWorker };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SlipReader = api;
})(typeof window !== 'undefined' ? window : globalThis);
